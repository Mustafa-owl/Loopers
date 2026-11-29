# Erbil Utilities: tidy the GitHub repository, add version control and lock main.
# Run it from the project folder in the VS Code terminal:   .\setup-github.ps1
$ErrorActionPreference = "Continue"

function Step($text) { Write-Host ""; Write-Host "== $text" -ForegroundColor Cyan }

# ---------------------------------------------------------------- checks
Step "Checking Git and the GitHub CLI"
if (-not (Get-Command git -ErrorAction SilentlyContinue)) { throw "Git is not installed. Install it from git-scm.com, reopen VS Code and run this again." }
if (-not (Test-Path ".git")) { throw "Run this from the project folder (the one with package.json and .git)." }
if (-not (Get-Command gh -ErrorAction SilentlyContinue)) {
  Write-Host "Installing the GitHub CLI..."
  winget install --id GitHub.cli -e --accept-source-agreements --accept-package-agreements
  $env:Path = [Environment]::GetEnvironmentVariable("Path", "Machine") + ";" + [Environment]::GetEnvironmentVariable("Path", "User")
}
gh auth status 2>$null
if ($LASTEXITCODE -ne 0) {
  Write-Host "Sign in to GitHub in the browser window that opens (choose GitHub.com, HTTPS, Login with a web browser)."
  gh auth login --hostname github.com --git-protocol https --web
}

git remote set-head origin -a 2>$null | Out-Null
$main = (git symbolic-ref --short refs/remotes/origin/HEAD 2>$null) -replace "^origin/", ""
if (-not $main) { $main = "main" }
git checkout $main
git pull origin $main
$repo = gh repo view --json nameWithOwner -q .nameWithOwner
Write-Host "Repository: $repo   Main branch: $main"

# ---------------------------------------------------------------- files
Step "Removing files that do not belong in the repository"
git rm -r --cached --ignore-unmatch --quiet CLAUDE.md .claude
Remove-Item -Recurse -Force -ErrorAction SilentlyContinue CLAUDE.md, .claude
git ls-files "*.zip" "*.docx" "*.mp4" "*.blend" ".env" | ForEach-Object { git rm --cached --quiet $_ }

$ignore = @'
node_modules/
data/
.env
*.log
.DS_Store
*.zip
'@
Set-Content -Path .gitignore -Value $ignore -Encoding utf8

Step "Writing the README"
$readme = @'
# Erbil Utilities

A website where neighbours in Erbil and the other Runaki cities of the Kurdistan Region report power cuts and water problems, see what is happening in their neighbourhood, and where the electricity and water teams handle those reports.

It works in Sorani, Kurmanji, Arabic and English, on cheap phones and slow connections, and residents never need an account.

This is a university course project (CSE301, Group 4). It is not an official government service.

## What it does

**For residents**

- Report a power or water problem in under a minute, with an optional exact spot and photo.
- Tap "Me too" or "Fine here" on a neighbour's report. One report alone shows as "not confirmed yet"; a place only turns red when a second person reports it or the team confirms it.
- See each neighbourhood's status, a map of the city, planned cuts and news.
- Get alerts for chosen neighbourhoods when a cut is confirmed and when a crew is on the way.
- Find the neighbourhood generators, their hours and prices, and whether each one is running.
- Reports made with no signal are kept and sent when the phone is back online.

**For generator owners**

- A private link, with no account or password, to say whether the generator is running and to set its hours and price.

**For the electricity and water teams**

- Personal accounts with roles (staff, supervisor, admin), each limited to its own service.
- An outage desk: every report gets a number (OUT-1142), and the team can confirm it, send a crew with an expected time back, mark it fixed, reopen it or hide it.
- A map of open reports, generators and the utilities' own sites (substations, water plants, pumping stations, reservoirs), with an optional 3D view.
- Private requests about a single house, chats with residents, photo approval, planned cuts, news and pop-up messages.
- An activity log of who did what.

## Built with

- **Server:** Node.js, Express 5 and SQLite (one file), with numbered SQL migrations.
- **Pages:** plain HTML, CSS and JavaScript. No framework and no build step.
- **Live updates:** Server-Sent Events. **Alerts:** Web Push, and SMS or WhatsApp where a gateway is set up.
- **Maps:** Leaflet with OpenStreetMap, and MapLibre with a self-hosted map file for the 3D view.
- **Tests:** Node's test runner, plus Playwright and axe for every page on a phone-sized screen.

## Run it on your computer

You need Node.js 20.12 or newer.

```
npm install
npm run seed
npm start
```

Then open http://localhost:8080.

`npm run seed` is optional. It fills the site with example reports, planned cuts, generators and team accounts so there is something to look at. The example team accounts are `admin`, `sara`, `karwan`, `rozhan` and `dilan`, all with the password `try-it-locally`. Sign in at http://localhost:8080/team.html.

Without the seed, create your first admin account with:

```
npm run create-admin -- --username admin --name "Admin"
```

## Other commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Runs the site and restarts it when server code changes |
| `npm test` | Runs every test, including each page in a real browser |
| `npm run lint` | Checks the code with ESLint |
| `npm run format` | Formats the code with Prettier |
| `npm run backup` | Makes a backup of the database |

## How the code is organised

```
public/     the pages, styles, scripts, fonts and images
server/     routes, services (all the rules), middleware and database migrations
views/      shared parts of pages (header, footer)
scripts/    seed data, admin account, backup and other helpers
test/       automated tests
docs/       API, architecture, deployment, operations and design rules
deploy/     example server configuration
```

## Working on the code

`main` holds the finished, working version and is protected: changes reach it only through a pull request that another member approves and that passes the tests. Day-to-day work goes into `dev` through feature branches (`feature/...`, `fix/...`). Versions are tagged (`v1.0.0`) and listed under Releases and in [`CHANGELOG.md`](CHANGELOG.md). See [`CONTRIBUTING.md`](CONTRIBUTING.md) for the commands and rules.

## Documentation

- [`docs/architecture.md`](docs/architecture.md): how the system is put together
- [`docs/api.md`](docs/api.md): every API endpoint
- [`docs/deploy.md`](docs/deploy.md): putting it on a server
- [`docs/operations.md`](docs/operations.md): running it day to day, including the 3D map setup
- [`docs/design-rules.md`](docs/design-rules.md): the look, colours and wording rules

## Privacy

Residents are never asked for a name. Phones are recognised only by a scrambled code, which is removed from reports after 7 days. Exact report locations are shown only to the team and deleted after 7 days. Reports are deleted after 180 days.

## Licence and credits

Code and design © 2026 NorthPoint Tech. All rights reserved. Made for a course project, non-commercial use only.

Third-party parts keep their own licences:

- Map data © OpenStreetMap contributors (ODbL). Leaflet (BSD-2), MapLibre (BSD-3), Protomaps basemaps (BSD-3).
- Three.js (MIT), used for the 3D street on the home page.
- Fonts: Barlow and Noto Sans Arabic (SIL Open Font License).
- Car models on the home page: "2022 Toyota Camry (XV70) Hybrid" and "2023 Nissan Altima / Teana" by Ddiaz Design, CC BY-NC-SA 4.0. A third model (2025 Toyota Camry) is included for this course project only and belongs to its original author.

The reports, generators and team accounts created by `npm run seed` are examples, not real data.
'@
Set-Content -Path README.md -Value $readme -Encoding utf8

Step "Running the existing checks on dev too"
$ci = ".github\workflows\ci.yml"
if (Test-Path $ci) {
  $text = Get-Content $ci -Raw
  $text = $text -replace "branches: \[main\]", "branches: [main, dev]"
  $text = $text -replace '(?m)^# Runs on every push.*\r?\n# while this is red.*\r?\n# repository settings, under Branches\)\.\r?\n', ''
  [IO.File]::WriteAllText((Resolve-Path $ci), $text)
}

git add -A
git diff --cached --quiet
if ($LASTEXITCODE -ne 0) {
  git commit -m "Update the README, run checks on dev and stop tracking local files"
  git push origin $main
} else { Write-Host "Nothing new to commit." }

# ---------------------------------------------------------------- branches and version
Step "Creating the dev branch"
git ls-remote --exit-code --heads origin dev *> $null
if ($LASTEXITCODE -ne 0) { git branch -f dev $main; git push -u origin dev } else { Write-Host "dev already exists." }
git checkout $main

Step "Tagging v1.0.0 and publishing the release"
git ls-remote --exit-code --tags origin v1.0.0 *> $null
if ($LASTEXITCODE -ne 0) {
  git tag -a v1.0.0 -m "First full version"
  git push origin v1.0.0
  gh release create v1.0.0 --title "v1.0.0" --notes "First full version of Erbil Utilities: resident reports with neighbour confirmation, the outage desk for the electricity and water teams, generators, planned cuts, alerts and the 3D map. See CHANGELOG.md for the full list."
} else { Write-Host "v1.0.0 already exists." }

# ---------------------------------------------------------------- repository page
Step "Setting the description and topics"
gh repo edit $repo --description "Report power cuts and water problems in Erbil, neighbourhood by neighbourhood" `
  --add-topic nodejs --add-topic express --add-topic sqlite --add-topic leaflet `
  --add-topic maplibre --add-topic kurdistan --add-topic erbil --add-topic utilities `
  --enable-wiki=false --delete-branch-on-merge

# ---------------------------------------------------------------- lock main
Step "Locking main"
$mainRules = @'
{
  "name": "Protect main",
  "target": "branch",
  "enforcement": "active",
  "conditions": { "ref_name": { "include": ["~DEFAULT_BRANCH"], "exclude": [] } },
  "bypass_actors": [ { "actor_id": 5, "actor_type": "RepositoryRole", "bypass_mode": "pull_request" } ],
  "rules": [
    { "type": "deletion" },
    { "type": "non_fast_forward" },
    { "type": "pull_request", "parameters": {
        "required_approving_review_count": 1,
        "dismiss_stale_reviews_on_push": true,
        "require_code_owner_review": false,
        "require_last_push_approval": false,
        "required_review_thread_resolution": false } },
    { "type": "required_status_checks", "parameters": {
        "strict_required_status_checks_policy": false,
        "required_status_checks": [ { "context": "checks" } ] } }
  ]
}
'@
$devRules = @'
{
  "name": "Protect dev",
  "target": "branch",
  "enforcement": "active",
  "conditions": { "ref_name": { "include": ["refs/heads/dev"], "exclude": [] } },
  "rules": [ { "type": "deletion" }, { "type": "non_fast_forward" } ]
}
'@
$existing = gh api "repos/$repo/rulesets" -q ".[].name" 2>$null
$locked = $true
foreach ($set in @(@{ name = "Protect main"; json = $mainRules }, @{ name = "Protect dev"; json = $devRules })) {
  if ($existing -contains $set.name) { Write-Host "$($set.name) already exists."; continue }
  $set.json | gh api "repos/$repo/rulesets" --method POST --input - | Out-Null
  if ($LASTEXITCODE -ne 0) { $locked = $false }
}

Step "Done"
if ($locked) {
  Write-Host "main is locked: changes need a pull request, one approval and passing tests. It can't be force-pushed or deleted." -ForegroundColor Green
} else {
  Write-Host "GitHub refused the branch rules. On a free account they only work on PUBLIC repositories." -ForegroundColor Yellow
  Write-Host "Either make the repository public, or get GitHub Pro free with the Student Developer Pack (education.github.com), then run this script again." -ForegroundColor Yellow
}
Write-Host "Last step is yours: Settings > Collaborators > Add people, and give each teammate the Write role."
Write-Host "Repository: https://github.com/$repo"
