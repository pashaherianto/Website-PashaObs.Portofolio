param(
    [Parameter(Position = 0)]
    [string]$Message = "Update portfolio"
)

$ErrorActionPreference = "Stop"

Set-Location $PSScriptRoot

$status = git status --porcelain
if (-not $status) {
    Write-Host "Tidak ada perubahan untuk dipush."
    exit 0
}

git pull --ff-only origin main

git add --all

$timestamp = Get-Date -Format "yyyy-MM-dd HH:mm"
$commitMessage = "$Message - $timestamp"

git diff --cached --quiet
if ($LASTEXITCODE -eq 0) {
    Write-Host "Tidak ada perubahan yang perlu dicommit."
    exit 0
}

git commit -m $commitMessage -m "Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>"
git push origin main
