[CmdletBinding()]
param(
  [ValidateRange(1, 120)]
  [int]$StartupTimeoutSeconds = 45
)

$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'

$backendPath = [System.IO.Path]::GetFullPath((Join-Path $PSScriptRoot '..'))
$repoRoot = [System.IO.Path]::GetFullPath((Join-Path $backendPath '..'))
$configPath = Join-Path $backendPath 'wrangler.phase6c3-test.jsonc'
$workerPath = Join-Path $backendPath 'phase6c3\worker.mjs'
$expectedTestHyperdriveId = '1523186efbfc4628ad403fe9b58695a3'
$forbiddenProductionHyperdriveId = '44ce2f5f514a4536bc892bf1c7a9030d'
$identityPath = '/__phase6c43/db-identity'
$previewProcess = $null
$failure = $null
$exitCode = 0
$savedEnvironment = @{}
$temporaryRoot = Join-Path $env:TEMP 'MarchelStore-Phase6C43'

function Write-PhaseStatus {
  param([string]$Message)
  Write-Host "[Phase 6C.4.3] $Message"
}

function Get-SafeOutputSummary {
  param([object[]]$Lines)

  $text = ($Lines | ForEach-Object { [string]$_ }) -join [Environment]::NewLine
  $text = [regex]::Replace($text, '(?i)postgres(?:ql)?://[^\s"''<>]+', '[database-url-redacted]')
  $text = [regex]::Replace($text, '(?i)(password|token|secret|connectionstring|DATABASE_URL|JWT_SECRET)(\s*[:=]\s*)[^\s,;]+', '$1$2[redacted]')
  $interesting = @($text -split "`r?`n" | Where-Object {
    $_ -match '(?i)error|warn|failed|success|bundl|built|entry|access is denied|resolve|upload size'
  } | Select-Object -First 12)
  if ($interesting.Count -eq 0) { return 'No diagnostic lines were emitted.' }
  return ($interesting -join [Environment]::NewLine)
}

function Invoke-CapturedCommand {
  param(
    [Parameter(Mandatory = $true)][string]$FilePath,
    [Parameter(Mandatory = $true)][string[]]$Arguments
  )

  $lines = @(& $FilePath @Arguments 2>&1)
  $code = $LASTEXITCODE
  return [pscustomobject]@{
    ExitCode = $code
    Lines = $lines
    Summary = Get-SafeOutputSummary -Lines $lines
  }
}

function Invoke-LocalJsonGet {
  param([Parameter(Mandatory = $true)][string]$Uri)

  $timer = [System.Diagnostics.Stopwatch]::StartNew()
  try {
    $response = Invoke-WebRequest -Uri $Uri -Method Get -UseBasicParsing -TimeoutSec 8
    $timer.Stop()
    $body = $null
    try { $body = $response.Content | ConvertFrom-Json } catch { }
    return [pscustomobject]@{
      StatusCode = [int]$response.StatusCode
      ElapsedMs = $timer.ElapsedMilliseconds
      Body = $body
      ErrorType = $null
    }
  } catch {
    $timer.Stop()
    $status = 0
    try { $status = [int]$_.Exception.Response.StatusCode } catch { }
    return [pscustomobject]@{
      StatusCode = $status
      ElapsedMs = $timer.ElapsedMilliseconds
      Body = $null
      ErrorType = $_.Exception.GetType().Name
    }
  }
}

try {
  Write-PhaseStatus 'Preflight: verifying execution identity and workspace.'
  $identity = [System.Security.Principal.WindowsIdentity]::GetCurrent().Name
  $accountName = ($identity -split '\\')[-1]
  if ($accountName -ne 'LENOVO') {
    throw "STOP: Windows account is '$accountName', not LENOVO. No Wrangler command was run."
  }
  if ((Split-Path -Leaf (Get-Location).Path) -ne 'backend' -or
      [System.IO.Path]::GetFullPath((Get-Location).Path) -ne $backendPath) {
    throw "STOP: Run this script from the backend directory: $backendPath"
  }
  if (-not (Test-Path -LiteralPath $backendPath -PathType Container)) {
    throw 'STOP: Backend directory is not accessible.'
  }
  if (-not (Test-Path -LiteralPath $configPath -PathType Leaf)) {
    throw 'STOP: TEST Wrangler config is missing.'
  }
  if (-not (Test-Path -LiteralPath $workerPath -PathType Leaf)) {
    throw 'STOP: TEST Worker entry point is not accessible.'
  }

  Write-PhaseStatus "Windows account verified: $accountName; computer: $env:COMPUTERNAME; PowerShell: $($PSVersionTable.PSVersion)."
  Write-PhaseStatus "Backend path verified: $backendPath"

  $git = Get-Command git.exe -ErrorAction SilentlyContinue
  if ($git) {
    $gitStatus = @(& $git.Source -C $repoRoot status --porcelain=v1)
    $stagedCount = 0
    $modifiedCount = 0
    $untrackedCount = 0
    foreach ($line in $gitStatus) {
      $state = ([string]$line).Substring(0, 2)
      if ($state -eq '??') { $untrackedCount++ }
      else {
        if ($state[0] -ne ' ') { $stagedCount++ }
        if ($state[1] -ne ' ') { $modifiedCount++ }
      }
    }
    Write-PhaseStatus "Git baseline: branch=$((& $git.Source -C $repoRoot branch --show-current)); staged=$stagedCount modified=$modifiedCount untracked=$untrackedCount."
  } else {
    Write-PhaseStatus 'Git executable unavailable; continuing with filesystem safeguards.'
  }

  Write-PhaseStatus 'Validating isolated TEST Wrangler config.'
  $config = Get-Content -LiteralPath $configPath -Raw | ConvertFrom-Json
  $bindings = @($config.hyperdrive)
  if ($bindings.Count -ne 1) { throw 'STOP: TEST config must contain exactly one Hyperdrive binding.' }
  if ($bindings[0].binding -ne 'HYPERDRIVE' -or $bindings[0].id -ne $expectedTestHyperdriveId) {
    throw 'STOP: TEST Hyperdrive binding or ID does not match the approved test resource.'
  }
  if ($bindings[0].remote -ne $true) { throw 'STOP: TEST Hyperdrive binding must use remote=true for local Hyperdrive development.' }
  if ($config.main -ne 'phase6c3/worker.mjs' -or $config.name -notmatch 'test|preview') {
    throw 'STOP: TEST Worker name or entry point is unexpected.'
  }
  if ($config.workers_dev -ne $false) { throw 'STOP: TEST config must not enable a public workers.dev endpoint.' }
  $rawConfig = Get-Content -LiteralPath $configPath -Raw
  if ($rawConfig.Contains($forbiddenProductionHyperdriveId)) {
    throw 'STOP: Production Hyperdrive ID is present in the TEST config.'
  }
  if (-not $config.vars -or $config.vars.NODE_ENV -ne 'test') {
    throw 'STOP: TEST config must set NODE_ENV=test.'
  }
  $entryResolved = [System.IO.Path]::GetFullPath((Join-Path $backendPath $config.main))
  if (-not $entryResolved.StartsWith($backendPath, [System.StringComparison]::OrdinalIgnoreCase)) {
    throw 'STOP: TEST Worker entry point resolves outside the backend workspace.'
  }
  Write-PhaseStatus "TEST binding verified: HYPERDRIVE=$expectedTestHyperdriveId; remote=true; production ID absent."

  $devVarsFiles = @(Get-ChildItem -LiteralPath $backendPath -Force -File -ErrorAction SilentlyContinue | Where-Object { $_.Name -like '.dev.vars*' })
  if ($devVarsFiles.Count -gt 0) {
    throw 'STOP: A .dev.vars file exists beside the TEST config. Review it locally and isolate its values before preview; the script did not read its contents.'
  }
  $workerSource = Get-Content -LiteralPath $workerPath -Raw
  if ($workerSource -match '(?i)dotenv/config|require\(["'']dotenv["'']\)|process\.env\.(DATABASE_URL|NEON_DATABASE_URL)') {
    throw 'STOP: TEST Worker entry directly loads dotenv or a production database environment variable.'
  }
  if (-not (Test-Path -LiteralPath (Join-Path $backendPath '.env'))) {
    Write-PhaseStatus 'backend/.env is absent.'
  } else {
    Write-PhaseStatus 'backend/.env exists; its contents were not read. Wrangler dotenv autoload will be disabled for child processes.'
  }

  $npx = Get-Command npx.cmd -ErrorAction Stop
  $node = Get-Command node.exe -ErrorAction Stop
  $npm = Get-Command npm.cmd -ErrorAction Stop
  $nodeResult = Invoke-CapturedCommand -FilePath $node.Source -Arguments @('--version')
  $npmResult = Invoke-CapturedCommand -FilePath $npm.Source -Arguments @('--version')
  $wranglerResult = Invoke-CapturedCommand -FilePath $npx.Source -Arguments @('wrangler', '--version')
  if ($nodeResult.ExitCode -ne 0 -or $npmResult.ExitCode -ne 0 -or $wranglerResult.ExitCode -ne 0) {
    throw 'STOP: Node.js, npm, or Wrangler version check failed.'
  }
  Write-PhaseStatus "Node.js=$($nodeResult.Lines -join ' '); npm=$($npmResult.Lines -join ' '); Wrangler=$($wranglerResult.Lines -join ' ')."

  $environmentNames = @(
    'CLOUDFLARE_LOAD_DEV_VARS_FROM_DOT_ENV',
    'WRANGLER_LOG_PATH',
    'CLOUDFLARE_HYPERDRIVE_LOCAL_CONNECTION_STRING_HYPERDRIVE',
    'DATABASE_URL', 'NEON_DATABASE_URL', 'DEVELOPMENT_DATABASE_URL',
    'TEST_DATABASE_URL', 'TEST_MIGRATION_DATABASE_URL', 'JWT_SECRET', 'NODE_ENV'
  )
  foreach ($name in $environmentNames) {
    $savedEnvironment[$name] = [System.Environment]::GetEnvironmentVariable($name, 'Process')
  }
  New-Item -ItemType Directory -Force -Path $temporaryRoot | Out-Null
  [System.Environment]::SetEnvironmentVariable('CLOUDFLARE_LOAD_DEV_VARS_FROM_DOT_ENV', 'false', 'Process')
  [System.Environment]::SetEnvironmentVariable('WRANGLER_LOG_PATH', $temporaryRoot, 'Process')
  foreach ($name in @('CLOUDFLARE_HYPERDRIVE_LOCAL_CONNECTION_STRING_HYPERDRIVE', 'DATABASE_URL', 'NEON_DATABASE_URL', 'DEVELOPMENT_DATABASE_URL', 'TEST_DATABASE_URL', 'TEST_MIGRATION_DATABASE_URL', 'JWT_SECRET', 'NODE_ENV')) {
    [System.Environment]::SetEnvironmentVariable($name, $null, 'Process')
  }
  Write-PhaseStatus 'Process-only environment isolated: dotenv auto-load disabled; inherited database URLs, local Hyperdrive override, JWT_SECRET, and NODE_ENV removed from child process environment.'

  Write-PhaseStatus 'Checking Wrangler authentication without starting OAuth.'
  $whoamiResult = Invoke-CapturedCommand -FilePath $npx.Source -Arguments @('wrangler', 'whoami')
  if ($whoamiResult.ExitCode -ne 0) {
    throw 'STOP: Wrangler authentication could not be verified in this LENOVO session. No OAuth was started. Sign in manually, then rerun this script.'
  }
  Write-PhaseStatus 'Wrangler whoami succeeded; account/token details were suppressed.'

  Write-PhaseStatus 'Running dry-run with the TEST config; no deployment is requested.'
  $dryRun = Invoke-CapturedCommand -FilePath $npx.Source -Arguments @('wrangler', 'deploy', '--dry-run', '--config', $configPath)
  if ($dryRun.ExitCode -ne 0) {
    Write-Host (Get-SafeOutputSummary -Lines $dryRun.Lines)
    throw "STOP: TEST dry-run failed with exit code $($dryRun.ExitCode)."
  }
  Write-PhaseStatus 'TEST dry-run passed.'

  $portProbe = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Loopback, 0)
  $portProbe.Start()
  $port = ([System.Net.IPEndPoint]$portProbe.LocalEndpoint).Port
  $portProbe.Stop()
  $baseUri = "http://127.0.0.1:$port"

  $previewStdout = Join-Path $temporaryRoot 'preview.stdout.log'
  $previewStderr = Join-Path $temporaryRoot 'preview.stderr.log'
  $powershellExe = Join-Path $PSHOME 'powershell.exe'
  $npxPathLiteral = $npx.Source.Replace("'", "''")
  $configPathLiteral = $configPath.Replace("'", "''")
  $tempPathLiteral = $temporaryRoot.Replace("'", "''")
  $previewCommand = "`$ErrorActionPreference='Stop'; Set-Location -LiteralPath '$backendPath'; `$env:CLOUDFLARE_LOAD_DEV_VARS_FROM_DOT_ENV='false'; `$env:WRANGLER_LOG_PATH='$tempPathLiteral'; & '$npxPathLiteral' wrangler dev --config '$configPathLiteral' --ip 127.0.0.1 --port $port --var 'JWT_SECRET:phase6c43-local-test-placeholder'"
  $encodedCommand = [Convert]::ToBase64String([Text.Encoding]::Unicode.GetBytes($previewCommand))

  Write-PhaseStatus "Starting local preview bound to loopback at $baseUri; no --remote flag will be used."
  $previewProcess = Start-Process -FilePath $powershellExe -ArgumentList @('-NoProfile', '-NonInteractive', '-ExecutionPolicy', 'Bypass', '-EncodedCommand', $encodedCommand) -WorkingDirectory $backendPath -PassThru -WindowStyle Hidden -RedirectStandardOutput $previewStdout -RedirectStandardError $previewStderr

  $health = $null
  $deadline = [DateTime]::UtcNow.AddSeconds($StartupTimeoutSeconds)
  while ([DateTime]::UtcNow -lt $deadline) {
    if ($previewProcess.HasExited) { throw "STOP: Local preview process exited early with code $($previewProcess.ExitCode). Logs are in $temporaryRoot." }
    $health = Invoke-LocalJsonGet -Uri "$baseUri/api/health"
    if ($health.StatusCode -eq 200) { break }
    Start-Sleep -Seconds 1
  }
  if (-not $health -or $health.StatusCode -ne 200 -or $health.Body.status -ne 'OK') {
    throw "STOP: GET /api/health did not return HTTP 200 with status OK. Diagnostic logs are in $temporaryRoot."
  }
  Write-PhaseStatus "GET /api/health PASSED: HTTP $($health.StatusCode), $($health.ElapsedMs) ms."

  $dbCheck = Invoke-LocalJsonGet -Uri "$baseUri/api/db-check"
  if ($dbCheck.StatusCode -ne 200 -or $dbCheck.Body.status -ne 'OK') {
    throw "STOP: GET /api/db-check failed (HTTP $($dbCheck.StatusCode), error type $($dbCheck.ErrorType)). Logs are in $temporaryRoot."
  }
  Write-PhaseStatus "GET /api/db-check PASSED: HTTP $($dbCheck.StatusCode), $($dbCheck.ElapsedMs) ms; route performs read-only SELECT 1."

  $identityResult = Invoke-LocalJsonGet -Uri "$baseUri$identityPath"
  if ($identityResult.StatusCode -ne 200 -or -not $identityResult.Body) {
    throw "STOP: Database identity query failed (HTTP $($identityResult.StatusCode), error type $($identityResult.ErrorType)). Logs are in $temporaryRoot."
  }
  $identityBody = $identityResult.Body
  if ($identityBody.database -ne 'postgres') { throw 'STOP: Runtime database identity does not match expected Supabase database name postgres.' }
  if ([string]$identityBody.version -notmatch 'PostgreSQL 17\.12') { throw 'STOP: Runtime PostgreSQL version does not match expected Supabase PostgreSQL 17.12.' }
  if ($identityBody.sslActive -ne $true) { throw 'STOP: Runtime SSL status is false or unavailable.' }
  if ([string]::IsNullOrWhiteSpace([string]$identityBody.username)) { throw 'STOP: Runtime database username was not returned.' }
  Write-PhaseStatus "Database identity PASSED via TEST binding: database=$($identityBody.database); PostgreSQL 17.12; SSL active; username present (value suppressed)."
  Write-PhaseStatus "Read-only identity query latency: $($identityResult.ElapsedMs) ms."
  Write-PhaseStatus 'All requested TEST runtime checks passed.'
} catch {
  $failure = $_.Exception.Message
  Write-Host "ERROR: $failure" -ForegroundColor Red
} finally {
  if ($previewProcess -and -not $previewProcess.HasExited) {
    Write-PhaseStatus "Stopping only preview process tree created by this script (PID $($previewProcess.Id))."
    $taskkill = Get-Command taskkill.exe -ErrorAction SilentlyContinue
    if ($taskkill) {
      & $taskkill.Source /PID $previewProcess.Id /T /F 2>$null | Out-Null
      Start-Sleep -Milliseconds 500
      $previewProcess.Refresh()
      if (-not $previewProcess.HasExited) {
        Write-Warning "Preview process PID $($previewProcess.Id) may still be running; stop only this script-created process tree."
        $exitCode = 1
      } else {
        Write-PhaseStatus 'Preview process tree stopped.'
      }
    } else {
      Write-Warning "taskkill.exe is unavailable. Stop only script-created preview PID $($previewProcess.Id) manually."
      $exitCode = 1
    }
  }
  foreach ($name in $savedEnvironment.Keys) {
    [System.Environment]::SetEnvironmentVariable($name, $savedEnvironment[$name], 'Process')
  }
  if ($temporaryRoot) { Write-PhaseStatus "Sanitized/redirected diagnostic logs, if any, are in $temporaryRoot." }
}

if ($failure) { exit 1 }
if ($exitCode -ne 0) { exit $exitCode }
exit 0
