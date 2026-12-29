# MARCHEL STORE — PHASE 6C.2.7
## Cloudflare Pages Deployment Investigation

**Tanggal pemeriksaan:** 3 Desember 2026 (Asia/Bangkok)  
**Status:** **ROOT CAUSE MOST LIKELY VERIFIED — production is on the last pushed deployment commit, while newer UI work remains local/uncommitted.**  
**Scope:** Read-only Git and Cloudflare Pages metadata review. No build, deployment, cache purge, or file cleanup was performed.

## Executive Summary

Cloudflare Pages API confirms project `marchel-store` uses the GitHub repository `Haiaklfth/Marchel-Store`, production branch `main`, and root build configuration `npm run build` → `dist`. Deployment `5df93d4e-ef4c-480f-b272-1d5901c340d2` succeeded on 3 November 2026 from commit `1a8a5d44c49f0b9c521a197416bf5e8fe5543187` (`update fitur`). The current `origin/main` points to that exact commit.

Local `main` is one commit ahead at `8c82978`, but that committed change only touches Prisma schema/migration files; there is no committed frontend change after the Pages deployment commit. Separately, the working tree has 39 tracked frontend-related files modified and 10 untracked frontend files. Those local UI changes are not part of GitHub `main`, so Cloudflare Pages cannot build them from the connected Git repository yet. This is the strongest explanation for seeing the older production UI when comparing it with the current local workspace.

The Pages build settings appear aligned with the repository root Vite setup: root directory is blank/root, build command is `npm run build`, and output directory is `dist`. The deployment’s queued, initialize, clone, build, and deploy stages all report success. No evidence indicates a wrong root directory or failed build. A browser cache could not be ruled out because the web inspection tool could not fetch the two public URLs, but cache is not needed to explain the difference between production and uncommitted local UI.

## Commit and Deployment Comparison

| Item | Observed | Status |
|---|---|---|
| Cloudflare Pages project | `marchel-store` | VERIFIED from Cloudflare API |
| Git repository configured in Pages | `Haiaklfth/Marchel-Store` | VERIFIED from Cloudflare API |
| Local Git remote | `Haiaklfth/Marchel-Store.git` | VERIFIED from local Git metadata |
| Owner spelling in prompt | `Haiaklft/Marchel-Store` | CONFLICTS by one trailing `h` with Cloudflare and local remote; likely a transcription difference, not a second repo proven |
| Production branch | `main` | VERIFIED from Pages project/deployment metadata |
| Deployed commit | `1a8a5d44c49f0b9c521a197416bf5e8fe5543187` (`1a8a5d4`) | VERIFIED from deployment trigger metadata |
| Deployment message | `update fitur` | VERIFIED |
| Deployment status | `success`; queued, initialize, clone, build, deploy stages all success | VERIFIED |
| Deployment time | 2026-11-03 07:27:35 UTC | VERIFIED |
| Production Pages deployment history returned | One production deployment; it is the supplied deployment | VERIFIED within the API result/scope |
| `origin/main` | `1a8a5d4` | VERIFIED locally; exactly the deployed commit |
| Local `main` HEAD | `8c82978`, one commit ahead of `origin/main` | VERIFIED locally |
| Commit after deployed commit | `feat(database): add bank account and order transfer snapshot`; only Prisma schema and migration files | VERIFIED from Git diff |
| Committed frontend change after deployment | None between deployed commit and local `main` | VERIFIED from Git history/diff |

The exact deployment commit exists in local Git and is an ancestor of local `main`. The `main` versus deployed-commit diff contains only:

- Added Prisma migration `20261116120000_add_bank_accounts_and_order_transfer_snapshot`.
- Updated `backend/prisma/schema.prisma`.

No UI change was committed after the deployment commit.

## Local UI Changes Not Included in Pages Deployment

Relative to deployed commit `1a8a5d4`, the current working tree has **39 tracked frontend-related paths modified** (including `src/index.css`, Home/Hero, Navbar/Footer, product/category/flash-sale components, cart/checkout, login/register, order success, and admin pages/routes). It also has **10 untracked frontend paths**, including new auth/brand/UI components, transition/scroll hooks, information/admin pages, and services.

These source changes are present in the local working tree only. They are neither staged nor committed, so a Git-connected Pages production build from branch `main` cannot contain them. This does not establish that every local modification is intended as the final UI; it establishes that these changes have not reached the configured production branch.

## Cloudflare Pages Build Configuration

Cloudflare project/deployment metadata reports:

| Setting | Observed | Assessment |
|---|---|---|
| Production branch | `main` | Matches local branch name |
| Repository root directory | Empty string (repository root) | Consistent with root `package.json`, `src/`, and `vite.config.js` |
| Build command | `npm run build` | Matches root `package.json` Vite build script |
| Build output directory | `dist` | Matches Vite default output directory |
| Framework preset | `react-router` | Metadata value; custom command/output are explicit. No evidence it caused the old UI |
| Production domain | `marchel-store.pages.dev` | VERIFIED from Pages project metadata |
| Deployment URL | `https://5df93d4e.marchel-store.pages.dev` | VERIFIED from deployment metadata |

The local root `package.json` defines `build: vite build`. The local root `vite.config.js` configures the React and Tailwind Vite plugins. The repository therefore has a matching root build setup; no frontend subdirectory is required by the current structure.

The local `dist` directory contains `index.html` and hashed Vite JavaScript/CSS assets, but those files have timestamps of **4 November 2026**, while modified UI source files include timestamps as late as **18 November 2026**. The local output is therefore older than at least some current local UI edits and cannot be used as proof that those edits were built or deployed. No build was run because this phase is read-only and a build could overwrite user-owned output.

## Root Cause Assessment

### Most likely cause — VERIFIED against Git/Pages state

Production is serving the latest successful Pages deployment from the latest pushed production-branch commit available in the connected repository, `1a8a5d4`. Current local UI work has not been committed/pushed, and the one local commit ahead is database-only. Therefore deployment success means that the configured build of `1a8a5d4` completed successfully; it does not mean newer uncommitted local UI changes were included.

This explains the symptom **if “UI lama” means the user is comparing production with the newer UI in this local working tree**.

### Other causes

- **Wrong build root/output:** No supporting evidence. Pages root, command, and `dist` align with the Vite repository layout.
- **A different connected repository:** No evidence. Cloudflare Pages source owner/repo matches the local Git remote. The owner spelling supplied in the prompt differs by a trailing `h`, while Pages metadata and local remote agree on `Haiaklfth`.
- **Browser/CDN cache:** NOT VERIFIED. Direct web inspection of the Pages URLs was inaccessible in this session. Since Pages reports a successful production deployment and only one production deployment in the returned history, the local uncommitted changes remain the demonstrated explanation; cache is not proven as the cause.
- **Actual rendered live UI:** NOT VERIFIED. No visual/browser response could be obtained here.

## Build Output and Project Folder Assessment

The Pages project is configured to clone the root of `Haiaklfth/Marchel-Store`, run its root `npm run build`, and publish root `dist`. The repository structure contains the frontend root package/config expected by those settings. This supports that Pages is building the intended repository root rather than a nested/alternate frontend folder.

However, the successful historical deployment’s actual artifact files were not downloaded or compared against the local build output. The build stage success is verified from deployment metadata, but byte-for-byte artifact contents and the live page’s rendered assets are not verified.

## Evidence Still Needed

No additional evidence is required to establish that local UI changes have not reached the configured production branch: Git status and history already prove that.

To distinguish a cache issue from a current Pages asset issue, a human browser check should compare:

1. `https://marchel-store.pages.dev` (production alias) and
2. `https://5df93d4e.marchel-store.pages.dev` (deployment-specific URL),

using a hard reload/private window and inspecting the loaded hashed JS/CSS asset names. If these URLs serve the same old bundle, that is consistent with the current deployment commit; it does not include local uncommitted edits. If they serve different bundles, capture response headers and asset hashes for a cache/routing investigation. No cache purge or configuration change is authorized here.

## Recommended Action

Review and approve the local UI changes, then use the project’s normal Git process to commit and push the intended frontend changes to the configured repository’s `main` branch. Cloudflare Pages is configured to build production from that branch. After the push, verify a new Pages deployment’s commit hash and success status, then compare the production alias against the deployment-specific URL. This recommendation is not executed in this phase.

## Git Status and Preservation

Status immediately before investigation:

- Staged: **0**
- Modified tracked: **57**
- Untracked: **43**
- Total status entries: **100**

Status immediately after report creation:

- Staged: **0**
- Modified tracked: **57**
- Untracked: **44**
- Total status entries: **101**

The only additional untracked file is this requested report. All pre-existing modified and untracked files were preserved. No source/configuration was edited, no Git operation changed repository state, and no Cloudflare setting or deployment was changed.
