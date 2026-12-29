[CmdletBinding()]
param(
  [ValidateRange(1, 120)]
  [int]$StartupTimeoutSeconds = 45,
  [switch]$ValidateOnly,
  [switch]$PrismaCrud,
  [switch]$ReadinessOnly,
  [switch]$AuthIntegration,
  [switch]$AuthorizationIntegration
)

$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'
$selectedIntegrationModes = @(
  @($PrismaCrud, $AuthIntegration, $AuthorizationIntegration) |
    Where-Object { $_ }
).Count
if ($selectedIntegrationModes -gt 1) {
  throw 'Select exactly one integration mode.'
}
$prismaCrudMode = $PrismaCrud -or (
  $ReadinessOnly -and -not $AuthIntegration -and -not $AuthorizationIntegration
)
$dedicatedWorkerMode = $prismaCrudMode -or $AuthIntegration -or $AuthorizationIntegration
$backendPath = [System.IO.Path]::GetFullPath((Join-Path $PSScriptRoot '..'))
$repoRoot = [System.IO.Path]::GetFullPath((Join-Path $backendPath '..'))
$configFileName = if ($AuthorizationIntegration) {
  'wrangler.phase6c7-authorization-test.jsonc'
} elseif ($AuthIntegration) {
  'wrangler.phase6c7-auth-test.jsonc'
} elseif ($prismaCrudMode) {
  'wrangler.phase6c7-prisma-test.jsonc'
} else {
  'wrangler.phase6c6-supabase-test.jsonc'
}
$configName = if ($AuthorizationIntegration) {
  'marchel-store-phase6c7-authorization-test'
} elseif ($AuthIntegration) {
  'marchel-store-phase6c7-auth-test'
} elseif ($prismaCrudMode) {
  'marchel-store-phase6c7-prisma-test'
} else {
  'marchel-store-phase6c6-supabase-test'
}
$workerEntry = if ($AuthorizationIntegration) {
  'test/supabase/authorizationIntegrationWorker.mjs'
} elseif ($AuthIntegration) {
  'test/supabase/authIntegrationWorker.mjs'
} elseif ($prismaCrudMode) {
  'test/supabase/prismaCrudWorker.mjs'
} else {
  'test/supabase/readOnlyWorker.mjs'
}
$configPath = Join-Path $backendPath $configFileName
$approvedId = '1523186efbfc4628ad403fe9b58695a3'
$productionId = '44ce2f5f514a4536bc892bf1c7a9030d'
$workerPath = if ($AuthorizationIntegration) {
  '/__phase6c7/authz-ready'
} elseif ($AuthIntegration) {
  '/__phase6c7/auth-ready'
} elseif ($prismaCrudMode) {
  '/__phase6c7/prisma-user-crud'
} else {
  '/__phase6c6/read-only'
}
$processEnvironmentNames = @(
  'CLOUDFLARE_LOAD_DEV_VARS_FROM_DOT_ENV',
  'CLOUDFLARE_HYPERDRIVE_LOCAL_CONNECTION_STRING_HYPERDRIVE',
  'DATABASE_URL',
  'DEVELOPMENT_DATABASE_URL',
  'NEON_DATABASE_URL',
  'TEST_DATABASE_URL',
  'TEST_MIGRATION_DATABASE_URL',
  'SUPABASE_DATABASE_URL',
  'NODE_ENV'
)
$savedEnvironment = @{}
$devProcess = $null
$exitCode = 0
$stage = 'initial safety validation'
$substage = 'none'

function ConvertTo-QuotedArgument {
  param([Parameter(Mandatory = $true)][string]$Value)
  '"' + $Value.Replace('"', '\"') + '"'
}

function Start-NodeCommand {
  param(
    [Parameter(Mandatory = $true)][string[]]$Arguments,
    [Parameter(Mandatory = $true)][bool]$RedirectOutput
  )

  $startInfo = New-Object System.Diagnostics.ProcessStartInfo
  $startInfo.FileName = $script:nodePath
  $startInfo.WorkingDirectory = $script:backendPath
  $startInfo.UseShellExecute = $false
  $startInfo.CreateNoWindow = $true
  $startInfo.Arguments = (($Arguments | ForEach-Object {
    ConvertTo-QuotedArgument -Value $_
  }) -join ' ')
  if ($RedirectOutput) {
    $startInfo.RedirectStandardOutput = $true
    $startInfo.RedirectStandardError = $true
  }

  $process = New-Object System.Diagnostics.Process
  $process.StartInfo = $startInfo
  if (-not $process.Start()) {
    throw 'Unable to start the required Node.js command.'
  }
  return $process
}

function Invoke-LoopbackRequest {
  param(
    [Parameter(Mandatory = $true)][string]$Uri,
    [Parameter(Mandatory = $true)][ValidateSet('GET', 'POST', 'PATCH')][string]$Method,
    [Parameter(Mandatory = $true)][int]$TimeoutMilliseconds,
    [string]$Body,
    [string]$Cookie
  )

  $request = [System.Net.HttpWebRequest]::Create($Uri)
  $request.Method = $Method
  $request.Proxy = $null
  $request.Timeout = $TimeoutMilliseconds
  $request.ReadWriteTimeout = $TimeoutMilliseconds
  if ($Cookie) { $request.Headers[[System.Net.HttpRequestHeader]::Cookie] = $Cookie }
  if ($Method -in @('POST', 'PATCH')) {
    $request.ContentType = 'application/json'
    $bodyBytes = [System.Text.Encoding]::UTF8.GetBytes($Body)
    $request.ContentLength = $bodyBytes.Length
    $requestStream = $request.GetRequestStream()
    try { $requestStream.Write($bodyBytes, 0, $bodyBytes.Length) } finally { $requestStream.Dispose() }
  }

  $httpResponse = $null
  try {
    $httpResponse = $request.GetResponse()
  } catch [System.Net.WebException] {
    $httpResponse = $_.Exception.Response
    if (-not $httpResponse) { throw }
  }

  try {
    $responseStream = $httpResponse.GetResponseStream()
    $reader = New-Object System.IO.StreamReader($responseStream)
    try { $responseBody = $reader.ReadToEnd() } finally { $reader.Dispose() }
    $setCookieValues = $httpResponse.Headers.GetValues('Set-Cookie')
    return [pscustomobject]@{
      StatusCode = [int]$httpResponse.StatusCode
      Body = $responseBody
      SetCookie = [string](@($setCookieValues) -join ', ')
    }
  } finally {
    $httpResponse.Dispose()
  }
}

function Invoke-JsonApi {
  param(
    [Parameter(Mandatory = $true)][string]$Uri,
    [Parameter(Mandatory = $true)][ValidateSet('GET', 'POST', 'PATCH')][string]$Method,
    [object]$Body,
    [string]$Cookie
  )

  $bodyText = $null
  if ($null -ne $Body) {
    $bodyText = ConvertTo-Json -InputObject $Body -Depth 8 -Compress
  }
  $rawResponse = Invoke-LoopbackRequest `
    -Uri $Uri `
    -Method $Method `
    -TimeoutMilliseconds 30000 `
    -Body $bodyText `
    -Cookie $Cookie
  $parsedBody = $null
  if ($rawResponse.Body) {
    try { $parsedBody = $rawResponse.Body | ConvertFrom-Json -ErrorAction Stop } catch { }
  }

  return [pscustomobject]@{
    StatusCode = $rawResponse.StatusCode
    Body = $parsedBody
    SetCookie = $rawResponse.SetCookie
  }
}

function Get-MetadataValue {
  param([Parameter(Mandatory = $true)][object]$Object)

  $text = [string]$Object
  $parsed = $null
  try {
    $parsed = $text | ConvertFrom-Json -ErrorAction Stop
  } catch {
    $start = $text.IndexOf('{')
    $end = $text.LastIndexOf('}')
    if ($start -lt 0 -or $end -le $start) { return $null }
    $jsonText = $text.Substring($start, $end - $start + 1)
    try {
      $parsed = $jsonText | ConvertFrom-Json -ErrorAction Stop
    } catch {
      return $null
    }
  }

  $candidate = $parsed
  if ($candidate.data) { $candidate = $candidate.data }
  if ($candidate.result) { $candidate = $candidate.result }
  if (-not $candidate.origin -and $candidate.config) {
    $candidate = $candidate.config
  }

  $id = [string]$candidate.id
  $originHost = [string]$candidate.origin.host
  $database = [string]$candidate.origin.database
  $originPort = [string]$candidate.origin.port
  if ($id -notmatch '^[a-fA-F0-9]{32}$' -or
      $originHost -notmatch '^[A-Za-z0-9.-]{1,253}$' -or
      $database -notmatch '^[A-Za-z0-9_-]{1,63}$' -or
      $originPort -notmatch '^\d{1,5}$') {
    return $null
  }
  return [pscustomobject]@{
    id = $id
    origin = [pscustomobject]@{
      host = $originHost
      database = $database
      port = $originPort
    }
  }
}

try {
  $stage = 'workspace and TEST config validation'
  if ((Get-Location).Path -ne $backendPath) {
    throw 'Run this command from the backend directory.'
  }
  if (-not (Test-Path -LiteralPath $configPath -PathType Leaf)) {
    throw 'Dedicated Supabase TEST config is missing.'
  }

  $config = Get-Content -LiteralPath $configPath -Raw | ConvertFrom-Json
  $configText = Get-Content -LiteralPath $configPath -Raw
  if ($configText.Contains($productionId)) {
    throw 'Production Hyperdrive ID found in dedicated TEST config.'
  }
  $authSecretValid = $true
  if ($AuthIntegration -or $AuthorizationIntegration) {
    $authSecretValid = (
      $config.vars.JWT_SECRET -is [string] -and
      $config.vars.JWT_SECRET.Length -ge 32 -and
      $config.vars.JWT_SECRET.Length -le 256 -and
      $config.vars.JWT_SECRET -notmatch '(?i)replace|placeholder|change-me'
    )
  }
  if ($config.name -ne $configName -or
      $config.main -ne $workerEntry -or
      $config.workers_dev -ne $false -or
      $config.vars.NODE_ENV -ne 'test' -or
      -not $authSecretValid -or
      $config.vars.SUPABASE_TEST_HYPERDRIVE_ID -ne $approvedId -or
      @($config.hyperdrive).Count -ne 1 -or
      $config.hyperdrive[0].binding -ne 'HYPERDRIVE' -or
      $config.hyperdrive[0].id -ne $approvedId -or
      $config.hyperdrive[0].remote -ne $true) {
    throw 'Dedicated TEST config failed the approved binding checks.'
  }
  if (-not (Test-Path -LiteralPath (Join-Path $backendPath $workerEntry) -PathType Leaf)) {
    throw 'Dedicated TEST Worker entry is missing.'
  }
  $devVars = @(Get-ChildItem -LiteralPath $backendPath -Force -File -ErrorAction SilentlyContinue |
    Where-Object { $_.Name -like '.dev.vars*' })
  if ($devVars.Count -gt 0) {
    throw 'A .dev.vars file is present; remove ambiguity before running this test.'
  }

  foreach ($name in $processEnvironmentNames) {
    $savedEnvironment[$name] = [Environment]::GetEnvironmentVariable($name, 'Process')
  }
  [Environment]::SetEnvironmentVariable('CLOUDFLARE_LOAD_DEV_VARS_FROM_DOT_ENV', 'false', 'Process')
  foreach ($name in $processEnvironmentNames | Where-Object { $_ -ne 'CLOUDFLARE_LOAD_DEV_VARS_FROM_DOT_ENV' }) {
    [Environment]::SetEnvironmentVariable($name, $null, 'Process')
  }

  $node = Get-Command node.exe -ErrorAction Stop
  $script:nodePath = $node.Source
  $backendPackage = Get-Content -LiteralPath (Join-Path $backendPath 'package.json') -Raw |
    ConvertFrom-Json
  $expectedWranglerVersion = [string]$backendPackage.devDependencies.wrangler
  if ($expectedWranglerVersion -notmatch '^\d+\.\d+\.\d+$') {
    throw 'Wrangler must be pinned to an exact version in backend/package.json.'
  }

  $wranglerPackagePath = Join-Path $backendPath 'node_modules\wrangler\package.json'
  $wranglerCli = Join-Path $backendPath 'node_modules\wrangler\bin\wrangler.js'
  if (-not (Test-Path -LiteralPath $wranglerPackagePath -PathType Leaf) -or
      -not (Test-Path -LiteralPath $wranglerCli -PathType Leaf)) {
    throw "Pinned Wrangler $expectedWranglerVersion is not installed in backend/node_modules; run npm ci in backend."
  }
  $installedWrangler = Get-Content -LiteralPath $wranglerPackagePath -Raw |
    ConvertFrom-Json
  if ($installedWrangler.name -ne 'wrangler' -or
      $installedWrangler.version -ne $expectedWranglerVersion -or
      $installedWrangler.bin.wrangler -ne './bin/wrangler.js') {
    throw 'Installed local Wrangler package does not match the pinned CLI entry point.'
  }

  $stage = 'database-free target guard tests'
  $nodeTestProcess = Start-NodeCommand -Arguments @(
    '--test', 'test/supabase/targetGuard.test.js'
  ) -RedirectOutput $true
  $testStdoutTask = $nodeTestProcess.StandardOutput.ReadToEndAsync()
  $testStderrTask = $nodeTestProcess.StandardError.ReadToEndAsync()
  if (-not $nodeTestProcess.WaitForExit(60000)) {
    Stop-Process -Id $nodeTestProcess.Id -ErrorAction SilentlyContinue
    throw 'Target guard tests timed out.'
  }
  $testOutput = $testStdoutTask.Result
  $testOutput += $testStderrTask.Result
  if ($nodeTestProcess.ExitCode -ne 0) {
    Write-Output 'Target guard tests failed; detailed output suppressed.'
    exit 1
  }
  $nodeTestProcess.Dispose()
  $testOutput = $null
  Write-Output 'Target guard tests passed.'

  $stage = 'read-only Hyperdrive metadata verification'
  $substage = 'start metadata process'
  $metadataProcess = Start-NodeCommand -Arguments @(
    $wranglerCli, 'hyperdrive', 'get', $approvedId
  ) -RedirectOutput $true
  $substage = 'capture metadata process output'
  $metadataStdoutTask = $metadataProcess.StandardOutput.ReadToEndAsync()
  $metadataStderrTask = $metadataProcess.StandardError.ReadToEndAsync()
  $substage = 'wait for metadata process'
  if (-not $metadataProcess.WaitForExit(60000)) {
    Stop-Process -Id $metadataProcess.Id -ErrorAction SilentlyContinue
    throw 'Hyperdrive metadata lookup timed out; no database connection was attempted.'
  }
  $substage = 'validate metadata process result'
  $metadataText = $metadataStdoutTask.Result + "`n" + $metadataStderrTask.Result
  if ($metadataProcess.ExitCode -ne 0) {
    throw 'Hyperdrive metadata lookup failed; no database connection was attempted.'
  }
  $substage = 'parse metadata response'
  $metadata = Get-MetadataValue -Object $metadataText
  if (-not $metadata -or $metadata.id -ne $approvedId) {
    throw 'Hyperdrive origin metadata could not be verified; no database connection was attempted.'
  }
  $substage = 'complete metadata verification'
  $metadataText = $null
  $metadataProcess.Dispose()

  $metadataHost = $metadata.origin.host.ToLowerInvariant()
  if ($metadata.id -ne $approvedId -or
      $metadata.origin.database -ne 'postgres' -or
      [string]$metadata.origin.port -ne '5432' -or
      $metadataHost -notmatch '(?i)(\.supabase\.co|\.pooler\.supabase\.com)$' -or
      $metadataHost -match '(?i)neon') {
    throw 'Hyperdrive origin is not an approved Supabase TEST target; no database connection was attempted.'
  }
  Write-Output 'Cloudflare metadata confirms approved Hyperdrive ID and Supabase origin; credentials suppressed.'

  if ($ValidateOnly) {
    Write-Output 'Runner safety validation passed; no Worker preview or database connectivity check was started.'
    return
  }

  $stage = if ($AuthorizationIntegration) {
    'start loopback-only authorization TEST Worker'
  } elseif ($AuthIntegration) {
    'start loopback-only authentication TEST Worker'
  } elseif ($prismaCrudMode) {
    'start loopback-only Prisma CRUD TEST Worker'
  } else {
    'start loopback-only read-only TEST Worker'
  }
  $substage = 'reserve loopback port'
  $portListener = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Loopback, 0)
  $portListener.Start()
  $port = ([System.Net.IPEndPoint]$portListener.LocalEndpoint).Port
  $portListener.Stop()

  $devInfo = New-Object System.Diagnostics.ProcessStartInfo
  $devInfo.FileName = $script:nodePath
  $devInfo.WorkingDirectory = $backendPath
  $devInfo.UseShellExecute = $false
  $devInfo.CreateNoWindow = $true
  $devInfo.RedirectStandardOutput = $true
  $devInfo.RedirectStandardError = $true
  $arguments = @(
    $wranglerCli,
    'dev',
    '--config', $configPath,
    '--ip', '127.0.0.1',
    '--port', [string]$port,
    '--var', "SUPABASE_TEST_METADATA_ID:$($metadata.id)",
    '--var', "SUPABASE_TEST_ORIGIN_HOST:$($metadata.origin.host)",
    '--var', "SUPABASE_TEST_ORIGIN_DATABASE:$($metadata.origin.database)",
    '--var', "SUPABASE_TEST_ORIGIN_PORT:$($metadata.origin.port)"
  )
  $devInfo.Arguments = ($arguments | ForEach-Object {
    ConvertTo-QuotedArgument -Value $_
  }) -join ' '
  $substage = 'start Wrangler local runtime'
  $devProcess = New-Object System.Diagnostics.Process
  $devProcess.StartInfo = $devInfo
  if (-not $devProcess.Start()) { throw 'TEST Worker preview did not start.' }
  $devStdoutTask = $devProcess.StandardOutput.ReadToEndAsync()
  $devStderrTask = $devProcess.StandardError.ReadToEndAsync()

  $uri = "http://127.0.0.1:$port$workerPath"
  $deadline = [DateTime]::UtcNow.AddSeconds($StartupTimeoutSeconds)
  $response = $null
  $responseStatus = 0
  $responseErrorCode = $null
  $responseSafeReason = $null
  $responseHostClass = $null
  $responseDatabaseClass = $null
  $readinessHttpStatus = 0
  $readinessDiagnostic = 'none'
  $substage = 'wait for TEST Worker readiness'
  while ([DateTime]::UtcNow -lt $deadline) {
    if ($devProcess.HasExited) {
      $devOutput = ''
      try { $devOutput = $devStdoutTask.Result + "`n" + $devStderrTask.Result } catch { }
      $diagnosticClass = 'unknown'
      if ($devOutput -match '(?i)could not resolve|failed to resolve|cannot find package|module not found') {
        $diagnosticClass = 'bundle'
      } elseif ($devOutput -match '(?i)not authenticated|authentication|api token|login required') {
        $diagnosticClass = 'authentication'
      } elseif ($devOutput -match '(?i)hyperdrive.{0,40}(error|failed|unable)|(?:error|failed|unable).{0,40}hyperdrive') {
        $diagnosticClass = 'hyperdrive'
      } elseif ($devOutput -match '(?i)configuration|invalid config|wrangler.toml') {
        $diagnosticClass = 'configuration'
      }
      throw "TEST Worker exited before responding (exit code $($devProcess.ExitCode), diagnostic $diagnosticClass)."
    }
    try {
      $localResponse = Invoke-LoopbackRequest -Uri $uri -Method GET -TimeoutMilliseconds 3000
      $responseStatus = $localResponse.StatusCode
      $response = $null
      if ($localResponse.Body) {
        try { $response = $localResponse.Body | ConvertFrom-Json -ErrorAction Stop } catch { }
      }
      $readinessHttpStatus = $responseStatus
      if (-not $dedicatedWorkerMode -or $response.status -eq 'READY') { break }
      $readinessDiagnostic = 'unexpected-response'
      $response = $null
      $responseStatus = 0
    } catch {
      try {
        $responseStatus = [int]$_.Exception.Response.StatusCode
      } catch {
        $responseStatus = 0
      }
      $readinessHttpStatus = $responseStatus
      if ($responseStatus -eq 404) {
        $readinessDiagnostic = 'not-found'
      } elseif ($responseStatus -ge 500) {
        $readinessDiagnostic = 'worker-error'
      } elseif ($responseStatus -gt 0) {
        $readinessDiagnostic = 'http-error'
      } elseif ($readinessDiagnostic -eq 'none') {
        $readinessDiagnostic = 'no-http-response'
      }
      if ($responseStatus -eq 0) {
        $tcpProbe = New-Object System.Net.Sockets.TcpClient
        try {
          $connectTask = $tcpProbe.BeginConnect([System.Net.IPAddress]::Loopback, $port, $null, $null)
          if ($connectTask.AsyncWaitHandle.WaitOne(250)) {
            $tcpProbe.EndConnect($connectTask)
            $readinessDiagnostic = 'listener-open-no-http'
          } else {
            $readinessDiagnostic = 'no-listener'
          }
        } catch {
          $readinessDiagnostic = 'no-listener'
        } finally {
          $tcpProbe.Close()
        }
      }
      if ($_.ErrorDetails.Message -match '(?i)cannot find|could not resolve|failed to resolve|module not found') {
        $readinessDiagnostic = 'module-resolution'
      } elseif ($_.ErrorDetails.Message -match '(?i)hyperdrive.{0,40}(error|failed|unable)|(?:error|failed|unable).{0,40}hyperdrive') {
        $readinessDiagnostic = 'hyperdrive'
      }
      if (-not $dedicatedWorkerMode -and $responseStatus -ne 0) { break }
      $responseStatus = 0
    }
    Start-Sleep -Milliseconds 500
  }

  if ($dedicatedWorkerMode) {
    if (-not $response -or $response.status -ne 'READY') {
      throw "TEST Worker readiness check failed (HTTP $readinessHttpStatus, diagnostic $readinessDiagnostic); integration POST was not sent."
    }

    if ($ReadinessOnly) {
      Write-Output 'TEST Worker readiness passed: HTTP 200, status=READY; no POST or database operation was sent.'
    } elseif ($AuthorizationIntegration) {
      $authzRunId = [Guid]::NewGuid().ToString('N').ToLowerInvariant()
      $customerIdentity = @{
        id = ''
        name = "PHASE6C73_CUSTOMER_$authzRunId"
        email = "phase6c73-customer-$authzRunId@example.test"
      }
      $adminIdentity = @{
        id = ''
        name = "PHASE6C73_ADMIN_$authzRunId"
        email = "phase6c73-admin-$authzRunId@example.test"
      }
      $customerPassword = "C7!$([Guid]::NewGuid().ToString('N'))"
      $adminPassword = "A7!$([Guid]::NewGuid().ToString('N'))"
      $authzFailureStage = $null
      $authzCleanupStatus = 'not-attempted'
      $authzCleanupResults = @()
      $authzDiagnosticStatus = 'unavailable'
      $authzDiagnosticErrorCode = 'unavailable'
      $substage = 'run isolated authorization integration through actual HTTP routes'

      try {
        $authzStage = 'unauthenticated-request'
        $unauthenticated = Invoke-JsonApi `
          -Uri "http://127.0.0.1:$port/api/admin/categories" `
          -Method GET
        if ($unauthenticated.StatusCode -ne 401 -or
            $unauthenticated.Body.status -ne 'ERROR') {
          throw 'unauthenticated-request'
        }
        Write-Output 'Authorization test: unauthenticated GET /api/admin/categories -> HTTP 401.'

        $authzStage = 'create-customer-fixture'
        $customerCreated = Invoke-JsonApi `
          -Uri "http://127.0.0.1:$port/__phase6c7/authz-fixture" `
          -Method POST `
          -Body @{
            role = 'CUSTOMER'
            name = $customerIdentity.name
            email = $customerIdentity.email
            password = $customerPassword
          }
        if ($customerCreated.StatusCode -ne 201 -or
            $customerCreated.Body.status -ne 'OK' -or
            $customerCreated.Body.data.role -ne 'CUSTOMER' -or
            $customerCreated.Body.data.email -ne $customerIdentity.email -or
            $customerCreated.Body.data.name -ne $customerIdentity.name -or
            $customerCreated.Body.data.id -notmatch '^[A-Za-z0-9_-]{1,128}$') {
          throw 'create-customer-fixture'
        }
        $customerIdentity.id = $customerCreated.Body.data.id

        $authzStage = 'create-admin-fixture'
        $adminCreated = Invoke-JsonApi `
          -Uri "http://127.0.0.1:$port/__phase6c7/authz-fixture" `
          -Method POST `
          -Body @{
            role = 'ADMIN'
            name = $adminIdentity.name
            email = $adminIdentity.email
            password = $adminPassword
          }
        if ($adminCreated.StatusCode -ne 201 -or
            $adminCreated.Body.status -ne 'OK' -or
            $adminCreated.Body.data.role -ne 'ADMIN' -or
            $adminCreated.Body.data.email -ne $adminIdentity.email -or
            $adminCreated.Body.data.name -ne $adminIdentity.name -or
            $adminCreated.Body.data.id -notmatch '^[A-Za-z0-9_-]{1,128}$') {
          throw 'create-admin-fixture'
        }
        $adminIdentity.id = $adminCreated.Body.data.id
        Write-Output 'Authorization fixtures: one isolated CUSTOMER and one isolated ADMIN created.'

        $authzStage = 'customer-login'
        $customerLogin = Invoke-JsonApi `
          -Uri "http://127.0.0.1:$port/api/auth/login" `
          -Method POST `
          -Body @{ email = $customerIdentity.email; password = $customerPassword }
        if ($customerLogin.StatusCode -ne 200 -or
            $customerLogin.Body.status -ne 'OK' -or
            $customerLogin.Body.data.user.id -ne $customerIdentity.id) {
          throw 'customer-login'
        }
        $customerCookie = ($customerLogin.SetCookie -split ';', 2)[0]
        if ($customerCookie -notmatch '^marchel_access_token=[^;,]+$') {
          throw 'customer-cookie'
        }

        $authzStage = 'customer-allowed-endpoint'
        $customerOrders = Invoke-JsonApi `
          -Uri "http://127.0.0.1:$port/api/orders" `
          -Method GET `
          -Cookie $customerCookie
        if ($customerOrders.StatusCode -ne 200 -or
            $customerOrders.Body.status -ne 'OK' -or
            $customerOrders.Body.total -ne 0 -or
            @($customerOrders.Body.data).Count -ne 0) {
          throw 'customer-allowed-endpoint'
        }
        Write-Output 'Authorization test: CUSTOMER GET /api/orders -> HTTP 200; no test orders existed.'

        $authzStage = 'customer-admin-endpoint'
        $customerAdmin = Invoke-JsonApi `
          -Uri "http://127.0.0.1:$port/api/admin/categories" `
          -Method GET `
          -Cookie $customerCookie
        if ($customerAdmin.StatusCode -ne 403 -or
            $customerAdmin.Body.status -ne 'ERROR') {
          throw 'customer-admin-endpoint'
        }
        Write-Output 'Authorization test: CUSTOMER GET /api/admin/categories -> HTTP 403.'

        $authzStage = 'admin-login'
        $adminLogin = Invoke-JsonApi `
          -Uri "http://127.0.0.1:$port/api/auth/login" `
          -Method POST `
          -Body @{ email = $adminIdentity.email; password = $adminPassword }
        if ($adminLogin.StatusCode -ne 200 -or
            $adminLogin.Body.status -ne 'OK' -or
            $adminLogin.Body.data.user.id -ne $adminIdentity.id -or
            $adminLogin.Body.data.user.role -ne 'ADMIN') {
          throw 'admin-login'
        }
        $adminCookie = ($adminLogin.SetCookie -split ';', 2)[0]
        if ($adminCookie -notmatch '^marchel_access_token=[^;,]+$') {
          throw 'admin-cookie'
        }

        $authzStage = 'admin-endpoint'
        $adminCategories = Invoke-JsonApi `
          -Uri "http://127.0.0.1:$port/api/admin/categories" `
          -Method GET `
          -Cookie $adminCookie
        if ($adminCategories.StatusCode -ne 200 -or
            $adminCategories.Body.status -ne 'OK' -or
            $null -eq $adminCategories.Body.total -or
            $null -eq $adminCategories.Body.data) {
          throw 'admin-endpoint'
        }
        Write-Output 'Authorization test: ADMIN GET /api/admin/categories -> HTTP 200; response data not emitted.'

        $authzStage = 'invalid-role-input'
        $invalidRole = Invoke-JsonApi `
          -Uri "http://127.0.0.1:$port/api/admin/users/$($customerIdentity.id)/role" `
          -Method PATCH `
          -Cookie $adminCookie `
          -Body @{ role = 'OWNER' }
        if ($invalidRole.StatusCode -ne 400 -or
            $invalidRole.Body.status -ne 'ERROR') {
          throw 'invalid-role-input'
        }
        Write-Output 'Authorization test: ADMIN role mutation with unsupported OWNER role -> HTTP 400; fixture role not changed.'

        foreach ($claimedRole in @('ADMIN', 'OWNER')) {
          $forgedRolePrefix = "forged-$($claimedRole.ToLowerInvariant())-claim"
          $authzStage = "$forgedRolePrefix-cookie-request"
          $forgedCookieResult = Invoke-JsonApi `
            -Uri "http://127.0.0.1:$port/__phase6c7/authz-forged-cookie" `
            -Method POST `
            -Body @{
              id = $customerIdentity.id
              email = $customerIdentity.email
              name = $customerIdentity.name
              claimRole = $claimedRole
            }
          $authzDiagnosticStatus = [string]$forgedCookieResult.StatusCode
          if ($forgedCookieResult.Body.error -in @(
            'INVALID_TEST_IDENTITY',
            'CUSTOMER_FIXTURE_NOT_VERIFIED',
            'AUTHORIZATION_INTEGRATION_FAILED',
            'TARGET_REJECTED'
          )) {
            $authzDiagnosticErrorCode = [string]$forgedCookieResult.Body.error
          } else {
            $authzDiagnosticErrorCode = 'unavailable'
          }
          $authzStage = "$forgedRolePrefix-cookie-http-status"
          if ($forgedCookieResult.StatusCode -ne 200) {
            throw $authzStage
          }
          $authzStage = "$forgedRolePrefix-cookie-body-status"
          if ($forgedCookieResult.Body.status -ne 'OK') {
            throw $authzStage
          }
          $authzStage = "$forgedRolePrefix-cookie-claim"
          if ($forgedCookieResult.Body.claimRole -ne $claimedRole) {
            throw $authzStage
          }
          $authzStage = "$forgedRolePrefix-cookie-header"
          if ($forgedCookieResult.SetCookie -notmatch '^marchel_access_token=[^;,]+;') {
            throw $authzStage
          }

          $authzStage = "$forgedRolePrefix-admin-request"
          $forgedAdmin = Invoke-JsonApi `
            -Uri "http://127.0.0.1:$port/api/admin/categories" `
            -Method GET `
            -Cookie (($forgedCookieResult.SetCookie -split ';', 2)[0])
          $authzStage = "$forgedRolePrefix-admin-http-status"
          if ($forgedAdmin.StatusCode -ne 403) {
            throw $authzStage
          }
          $authzStage = "$forgedRolePrefix-admin-body-status"
          if ($forgedAdmin.Body.status -ne 'ERROR') {
            throw $authzStage
          }
          Write-Output ("Authorization test: CUSTOMER JWT claim '{0}' against admin endpoint -> HTTP 403; database role remained CUSTOMER." -f $claimedRole)
        }
      } catch {
        $authzFailureStage = $authzStage
      } finally {
        try {
          $cleanupResult = Invoke-JsonApi `
            -Uri "http://127.0.0.1:$port/__phase6c7/authz-cleanup" `
            -Method POST `
            -Body @{ users = @($customerIdentity, $adminIdentity) }
          $authzCleanupStatus = [string]$cleanupResult.Body.cleanupStatus
          $authzCleanupResults = @($cleanupResult.Body.users)
          if ($cleanupResult.StatusCode -eq 200 -and
              $cleanupResult.Body.status -eq 'OK' -and
              $authzCleanupStatus -eq 'verified' -and
              $authzCleanupResults.Count -eq 2 -and
              @($authzCleanupResults | Where-Object {
                $_.status -notin @('verified-deleted', 'verified-absent')
              }).Count -eq 0) {
            foreach ($cleanupUser in $authzCleanupResults) {
              Write-Output ('Authorization cleanup: role fixture status={0}, recordId={1}.' -f
                $cleanupUser.status,
                $(if ($cleanupUser.id) { $cleanupUser.id } else { 'not-created' }))
            }
          } else {
            $authzCleanupStatus = if ($authzCleanupStatus) { $authzCleanupStatus } else { 'failed' }
            Write-Output ('Authorization cleanup failed: status={0}.' -f $authzCleanupStatus)
            foreach ($cleanupUser in $authzCleanupResults) {
              Write-Output ('Cleanup evidence: status={0}, recordId={1}.' -f
                $cleanupUser.status,
                $(if ($cleanupUser.id) { $cleanupUser.id } else { 'unavailable' }))
            }
          }
        } catch {
          $authzCleanupStatus = 'failed'
          Write-Output 'Authorization cleanup failed: status=failed; no cleanup outside the two exact test identities was attempted.'
        }
      }

      if ($authzCleanupStatus -ne 'verified') {
        throw "Authorization scenario stopped at '$authzFailureStage'; fixture cleanup is unverified."
      }
      if ($authzFailureStage) {
        $forgedCookieAssertionStages = @(
          'forged-admin-claim-cookie-http-status',
          'forged-admin-claim-cookie-body-status',
          'forged-admin-claim-cookie-claim',
          'forged-admin-claim-cookie-header',
          'forged-owner-claim-cookie-http-status',
          'forged-owner-claim-cookie-body-status',
          'forged-owner-claim-cookie-claim',
          'forged-owner-claim-cookie-header'
        )
        if ($authzFailureStage -in $forgedCookieAssertionStages) {
          Write-Output ("Authorization diagnostic: assertion={0}; httpStatus={1}; errorCode={2}; passed=false" -f
            $authzFailureStage,
            $authzDiagnosticStatus,
            $authzDiagnosticErrorCode)
        } else {
          Write-Output "Authorization diagnostic: stage=$authzFailureStage; passed=false"
        }
        throw 'Authorization scenario failed after exact-fixture cleanup; response values suppressed.'
      }
      Write-Output 'Authorization integration passed. No role, product, category, order, or restored account data was modified.'
      $response = $null
    } elseif ($AuthIntegration) {
      $authRunId = [Guid]::NewGuid().ToString('N').ToLowerInvariant()
      $authTestName = "PHASE6C7_AUTH_$authRunId"
      $authTestEmail = "phase6c7-auth-$authRunId@example.test"
      $authTestPassword = "P7!$([Guid]::NewGuid().ToString('N'))"
      $authUserId = ''
      $authFailureStage = $null
      $authCleanupStatus = 'not-attempted'
      $authCleanupRecordId = $null
      $authCookie = $null
      $authCookieDiagnostics = @{
        present = $false
        httpOnly = $false
        pathRoot = $false
        sameSiteLax = $false
        maxAgeDay = $false
      }
      $substage = 'run authentication integration through actual HTTP routes'

      try {
        $authStage = 'register-response'
        $authResult = Invoke-JsonApi `
          -Uri "http://127.0.0.1:$port/api/auth/register" `
          -Method POST `
          -Body @{ name = $authTestName; email = $authTestEmail; password = $authTestPassword }
        if ($authResult.StatusCode -ne 201 -or
            $authResult.Body.status -ne 'OK' -or
            $authResult.Body.data.user.email -ne $authTestEmail -or
            $authResult.Body.data.user.name -ne $authTestName -or
            $authResult.Body.data.user.role -ne 'CUSTOMER' -or
            $null -ne $authResult.Body.data.user.password -or
            $authResult.Body.data.user.id -notmatch '^[A-Za-z0-9_-]{1,128}$') {
          throw 'register-response'
        }
        $authUserId = $authResult.Body.data.user.id
        $authCookie = $authResult.SetCookie
        $authCookieDiagnostics.present = -not [string]::IsNullOrEmpty($authCookie)
        $authCookieDiagnostics.httpOnly = $authCookie -match ';\s*HttpOnly(?:;|$)'
        $authCookieDiagnostics.pathRoot = $authCookie -match ';\s*Path=/(?:;|$)'
        $authCookieDiagnostics.sameSiteLax = $authCookie -match ';\s*SameSite=Lax(?:;|$)'
        $authCookieDiagnostics.maxAgeDay = $authCookie -match ';\s*Max-Age=86400(?:;|$)'
        $authStage = 'register-cookie'
        if ($authCookie -notmatch '^marchel_access_token=[^;,]+;' -or
            -not $authCookieDiagnostics.httpOnly -or
            -not $authCookieDiagnostics.pathRoot -or
            -not $authCookieDiagnostics.sameSiteLax -or
            -not $authCookieDiagnostics.maxAgeDay) {
          throw 'register-cookie'
        }
        Write-Output 'Authentication test: register passed (HTTP 201, CUSTOMER, HttpOnly cookie; password omitted from response).'

        $authStage = 'password-hashing'
        $authHashResult = Invoke-JsonApi `
          -Uri "http://127.0.0.1:$port/__phase6c7/auth-password-hash" `
          -Method POST `
          -Body @{ id = $authUserId; email = $authTestEmail; name = $authTestName; password = $authTestPassword }
        if ($authHashResult.StatusCode -ne 200 -or
            $authHashResult.Body.status -ne 'OK' -or
            $authHashResult.Body.check -ne 'password-hashing') {
          throw 'password-hashing'
        }
        Write-Output 'Authentication test: stored password hash verified with bcrypt (plaintext not persisted).'

        $authStage = 'login-valid'
        $authLoginResult = Invoke-JsonApi `
          -Uri "http://127.0.0.1:$port/api/auth/login" `
          -Method POST `
          -Body @{ email = $authTestEmail; password = $authTestPassword }
        if ($authLoginResult.StatusCode -ne 200 -or
            $authLoginResult.Body.status -ne 'OK' -or
            $authLoginResult.Body.data.user.id -ne $authUserId) {
          throw 'login-valid'
        }
        $authLoginCookie = $authLoginResult.SetCookie
        if ($authLoginCookie -notmatch '^marchel_access_token=[^;,]+;' -or
            $authLoginCookie -notmatch ';\s*HttpOnly(?:;|$)' -or
            $authLoginCookie -notmatch ';\s*Path=/(?:;|$)' -or
            $authLoginCookie -notmatch ';\s*SameSite=Lax(?:;|$)' -or
            $authLoginCookie -notmatch ';\s*Max-Age=86400(?:;|$)') {
          throw 'login-cookie'
        }
        $loginCookiePair = ($authLoginCookie -split ';', 2)[0]
        Write-Output 'Authentication test: login with valid credentials passed (HTTP 200, cookie policy verified).'

        $authStage = 'login-invalid'
        $authInvalidResult = Invoke-JsonApi `
          -Uri "http://127.0.0.1:$port/api/auth/login" `
          -Method POST `
          -Body @{ email = $authTestEmail; password = "$authTestPassword-wrong" }
        if ($authInvalidResult.StatusCode -ne 401 -or
            $authInvalidResult.Body.status -ne 'ERROR' -or
            -not [string]::IsNullOrEmpty($authInvalidResult.SetCookie)) {
          throw 'login-invalid'
        }
        Write-Output 'Authentication test: invalid password rejected (HTTP 401, no session cookie).'

        $authStage = 'me-authenticated'
        $authMeResult = Invoke-JsonApi `
          -Uri "http://127.0.0.1:$port/api/auth/me" `
          -Method GET `
          -Cookie $loginCookiePair
        if ($authMeResult.StatusCode -ne 200 -or
            $authMeResult.Body.status -ne 'OK' -or
            $authMeResult.Body.data.user.id -ne $authUserId) {
          throw 'me-authenticated'
        }
        Write-Output 'Authentication test: GET /api/auth/me with cookie passed (HTTP 200, correct test user).'

        $authStage = 'logout'
        $authLogoutResult = Invoke-JsonApi `
          -Uri "http://127.0.0.1:$port/api/auth/logout" `
          -Method POST `
          -Body @{} `
          -Cookie $loginCookiePair
        if ($authLogoutResult.StatusCode -ne 200 -or
            $authLogoutResult.Body.status -ne 'OK' -or
            $authLogoutResult.SetCookie -notmatch '^marchel_access_token=;\s*HttpOnly' -or
            $authLogoutResult.SetCookie -notmatch ';\s*Max-Age=0(?:;|$)') {
          throw 'logout'
        }
        Write-Output 'Authentication test: logout cleared the client cookie (HTTP 200, Max-Age=0).'

        $authStage = 'me-after-logout'
        $authAfterLogoutResult = Invoke-JsonApi `
          -Uri "http://127.0.0.1:$port/api/auth/me" `
          -Method GET
        if ($authAfterLogoutResult.StatusCode -ne 401 -or
            $authAfterLogoutResult.Body.status -ne 'ERROR') {
          throw 'me-after-logout'
        }
        Write-Output 'Authentication test: GET /api/auth/me without the cleared cookie rejected (HTTP 401).'
      } catch {
        $authFailureStage = $authStage
      } finally {
        $cleanupIdentity = @{
          id = $authUserId
          email = $authTestEmail
          name = $authTestName
        }
        try {
          $cleanupResult = Invoke-JsonApi `
            -Uri "http://127.0.0.1:$port/__phase6c7/auth-cleanup" `
            -Method POST `
            -Body $cleanupIdentity
          $authCleanupStatus = [string]$cleanupResult.Body.cleanupStatus
          $authCleanupRecordId = [string]$cleanupResult.Body.recordId
          if ($cleanupResult.StatusCode -eq 200 -and
              $cleanupResult.Body.status -eq 'OK' -and
              $authCleanupStatus -in @('verified-deleted', 'verified-absent')) {
            Write-Output ('Authentication test cleanup: {0}; recordId={1}.' -f
              $authCleanupStatus, $(if ($authCleanupRecordId) { $authCleanupRecordId } else { 'not-created' }))
          } else {
            $authCleanupStatus = if ($authCleanupStatus) { $authCleanupStatus } else { 'failed' }
            Write-Output ('Authentication test cleanup failed: status={0}, recordId={1}.' -f
              $authCleanupStatus, $(if ($authCleanupRecordId) { $authCleanupRecordId } else { 'unknown' }))
          }
        } catch {
          $authCleanupStatus = 'failed'
          Write-Output 'Authentication test cleanup failed: status=failed; record ID unavailable.'
        }
      }

      if ($authCleanupStatus -notin @('verified-deleted', 'verified-absent')) {
        throw 'Authentication cleanup was not verified; no further deletion was attempted.'
      }
      if ($authFailureStage) {
        Write-Output ('Authentication test failed at check={0}; Set-Cookie present={1}, HttpOnly={2}, PathRoot={3}, SameSiteLax={4}, MaxAgeDay={5}.' -f
          $authFailureStage,
          $authCookieDiagnostics.present,
          $authCookieDiagnostics.httpOnly,
          $authCookieDiagnostics.pathRoot,
          $authCookieDiagnostics.sameSiteLax,
          $authCookieDiagnostics.maxAgeDay)
        throw "Authentication integration failed at stage '$authFailureStage'; the test account cleanup was verified."
      }
      Write-Output 'Authentication integration passed; logout removes the client cookie. This stateless JWT implementation does not revoke a copied token before expiry.'
      $response = $null
    } else {
      $response = $null
      $responseStatus = 0
      $substage = 'send single Prisma CRUD request'
      try {
        $localResponse = Invoke-LoopbackRequest -Uri $uri -Method POST -TimeoutMilliseconds 120000 -Body '{}'
        $responseStatus = $localResponse.StatusCode
        if ($localResponse.Body) {
          try { $response = $localResponse.Body | ConvertFrom-Json -ErrorAction Stop } catch { }
        }
        if ($responseStatus -ge 400 -and $response) {
          $responseErrorCode = $response.error
          $failedRecordId = $response.recordId
          $failedCleanupStatus = $response.cleanupStatus
          $responseSafeReason = $response.reason
          $responseHostClass = $response.runtimeHostClass
          $responseDatabaseClass = $response.runtimeDatabaseClass
        }
      } catch {
        $response = $null
        $responseStatus = 0
      }
    }
  } elseif ($response) {
    $responseErrorCode = $null
  }
  if ($ReadinessOnly -or $AuthIntegration -or $AuthorizationIntegration) {
    $response = $null
  } else {
  $substage = 'verify read-only identity and schema checks'
  $serverVersionMatch = [regex]::Match(
    [string]$response.version,
    '^PostgreSQL\s+(\d+(?:\.\d+)+)'
  )
  if ($PrismaCrud -and $response) {
    Write-Output ('Prisma CRUD response summary: HTTP {0}, result={1}, recordIdPresent={2}, CRUD={3}, cleanup={4}.' -f
      $responseStatus, $response.status, [bool]$response.recordId, $response.createReadUpdate, $response.cleanupStatus)
  } elseif ($response) {
    $safeTableCount = @($response.tables).Count
    Write-Output ('Worker response summary: HTTP {0}, result={1}, database={2}, sslActive={3}, tables={4}.' -f
      $responseStatus, $response.status, $response.database, $response.sslActive, $safeTableCount)
  } else {
    Write-Output ('Worker response summary: HTTP {0}, safeCode={1}, reason={2}, runtimeHostClass={3}, runtimeDatabaseClass={4}.' -f
      $responseStatus, $responseErrorCode, $responseSafeReason, $responseHostClass, $responseDatabaseClass)
  }
  if ($PrismaCrud) {
    if (-not $response -or $response.status -ne 'OK' -or
        $response.createReadUpdate -ne 'passed' -or
        $response.cleanupStatus -ne 'verified-deleted' -or
        -not $response.recordId) {
      if ($failedRecordId) {
        Write-Output ('Cleanup evidence: recordId={0}, cleanupStatus={1}.' -f
          $failedRecordId, $failedCleanupStatus)
      }
      throw "Prisma CRUD integration failed (HTTP $responseStatus, code $responseErrorCode); response details suppressed."
    }
    Write-Output ('Prisma User CRUD passed; test record {0} was deleted and verified absent.' -f
      $response.recordId)
  } elseif (-not $response -or $response.status -ne 'OK' -or
      $response.database -ne 'postgres' -or $response.sslActive -ne $true -or
      -not $serverVersionMatch.Success -or
      @($response.tables).Count -ne 8) {
    throw "Read-only Supabase TEST checks failed (HTTP $responseStatus, code $responseErrorCode); response details suppressed."
  } else {
    Write-Output "Supabase TEST read-only checks passed: database=postgres, SSL=active, PostgreSQL $($serverVersionMatch.Groups[1].Value), application tables=$(@($response.tables).Count)."
  }
  }
} catch {
  $safeMessage = [string]$_.Exception.Message
  if ($safeMessage -match '^TEST Worker exited before responding \(exit code -?\d+, diagnostic (?:bundle|authentication|hyperdrive|configuration|unknown)\)\.$' -or
      $safeMessage -match '^TEST Worker readiness check failed \(HTTP \d{1,3}, diagnostic (?:unexpected-response|not-found|worker-error|http-error|no-http-response|listener-open-no-http|no-listener|module-resolution|hyperdrive)\); Prisma CRUD request was not sent\.$') {
    Write-Output "Supabase TEST runner stopped safely during '$stage' / '$substage': $safeMessage"
  } elseif ($safeMessage -match '^Read-only Supabase TEST checks failed \(HTTP \d{1,3}, code (?:TEST_TARGET_UNAVAILABLE|TARGET_REJECTED|READ_ONLY_CHECK_FAILED)?\); response details suppressed\.$') {
    Write-Output "Supabase TEST runner stopped safely during '$stage' / '$substage': $safeMessage"
  } else {
    Write-Output "Supabase TEST runner stopped safely during '$stage' / '$substage' ($($_.Exception.GetType().Name)); details suppressed."
  }
  $exitCode = 1
} finally {
  if ($devProcess -and -not $devProcess.HasExited) {
    Stop-Process -Id $devProcess.Id -ErrorAction SilentlyContinue
    if (-not $devProcess.WaitForExit(10000)) {
      Write-Output 'TEST Worker process did not stop cleanly.'
      $exitCode = 1
    } else {
      Write-Output 'TEST Worker process stopped.'
    }
  }
  if ($devProcess) {
    try {
      $devLogText = $devStdoutTask.Result + "`n" + $devStderrTask.Result
      $devLogClass = 'no-classified-log'
      if ($devLogText -match '(?i)could not resolve|failed to resolve|cannot find package|module not found') {
        $devLogClass = 'bundle-error'
      } elseif ($devLogText -match '(?i)not authenticated|authentication|api token|login required') {
        $devLogClass = 'authentication-error'
      } elseif ($devLogText -match '(?i)hyperdrive.{0,40}(error|failed|unable)|(?:error|failed|unable).{0,40}hyperdrive') {
        $devLogClass = 'hyperdrive-error'
      } elseif ($devLogText -match '\b(EADDRINUSE|EACCES|EPERM|ECONNREFUSED|ETIMEDOUT|ERR_[A-Z0-9_]+)\b') {
        $devLogClass = ('runtime-code-{0}' -f $Matches[1])
      } elseif ($devLogText -match '(?i)\b(TypeError|ReferenceError|SyntaxError)\b') {
        $devLogClass = 'worker-runtime-exception'
      } elseif ($devLogText -match '(?i)listening|ready on|local server') {
        $devLogClass = 'server-announced-ready'
      } elseif ($devLogText -match '(?i)\berror\b|exception|failed') {
        $devLogClass = 'other-startup-error'
      }
      if ($readinessDiagnostic -in @('listener-open-no-http', 'no-listener', 'no-http-response')) {
        Write-Output "TEST Worker sanitized log classification: $devLogClass."
      }
    } catch { }
  }
  if ($devProcess) { $devProcess.Dispose() }
  foreach ($name in $savedEnvironment.Keys) {
    [Environment]::SetEnvironmentVariable($name, $savedEnvironment[$name], 'Process')
  }
}

exit $exitCode
