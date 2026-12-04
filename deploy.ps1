# =========================================================
#  BOUALEM ABDERAOUF — Portfolio : all-in-one deploy script
#  Usage (in this folder):
#     powershell -ExecutionPolicy Bypass -File .\deploy.ps1
# =========================================================

# ---- EDIT ME -------------------------------------------------
$GitHubUser = "raouf2103"
$RepoName   = "raouf2103.github.io"   # keeps your site at https://raouf2103.github.io
$CommitMsg  = "feat: publish portfolio"
# --------------------------------------------------------------

$ErrorActionPreference = "Stop"
Write-Host "`n=== Portfolio deploy ===" -ForegroundColor Cyan

# 1) Make sure git identity exists
$name  = git config --global user.name
$email = git config --global user.email
if (-not $name -or -not $email) {
  Write-Host "! Git identity not set. Configure it once with:" -ForegroundColor Yellow
  Write-Host '   git config --global user.name  "Your Name"'
  Write-Host '   git config --global user.email "you@example.com"'
  exit 1
}

# 2) Init repo + first commit
if (-not (Test-Path ".git")) { git init | Out-Null }
git add .
git commit -m $CommitMsg
git branch -M main

# 3) Remote
$remote = "https://github.com/$GitHubUser/$RepoName.git"
$existing = git remote get-url origin 2>$null
if ($existing) { git remote set-url origin $remote } else { git remote add origin $remote }

# 4) Push (a browser window may open to sign in to GitHub the first time)
Write-Host "`nPushing to $remote ..." -ForegroundColor Cyan
git push -u origin main

Write-Host "`n=== Done! ===" -ForegroundColor Green
Write-Host "Enable Pages once (if not already):" -ForegroundColor Cyan
Write-Host "  GitHub repo -> Settings -> Pages -> Source: 'Deploy from a branch'"
Write-Host "  Branch: main  /  folder: / (root)  -> Save"
Write-Host "`nYour site:  https://$GitHubUser.github.io" -ForegroundColor Green
