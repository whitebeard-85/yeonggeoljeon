$ErrorActionPreference = 'Stop'
Set-Location -LiteralPath $PSScriptRoot
$owner = 'whitebeard-85'
$repo = "$owner/yeonggeoljeon"
function Invoke-Gh {
    param([Parameter(ValueFromRemainingArguments=$true)][string[]]$Arguments)
    & gh @Arguments
    if ($LASTEXITCODE -ne 0) { throw "GitHub CLI failed (exit code $LASTEXITCODE)." }
}
$login = (Invoke-Gh api user --jq .login).Trim()
if ($login -ne $owner) { throw "Wrong GitHub account: $login. Expected $owner." }
$remotes = & git remote
if ($remotes -contains 'origin') {
    $remoteUrl = (& git remote get-url origin).Trim()
    if ($remoteUrl -ne "https://github.com/$repo.git" -and $remoteUrl -ne "git@github.com:$repo.git") { throw "Origin points to a different repository. Stopping." }
    & git push -u origin main
    if ($LASTEXITCODE -ne 0) { throw 'Push failed.' }
} else {
    Invoke-Gh repo create $repo --public --source . --remote origin --push --description '삼국지 영걸전 복각 유광판 프로젝트 공식 홈페이지'
}
# A new repository returns HTTP 404 until Pages is enabled.
# Windows PowerShell 5.1 may treat native stderr as a terminating error.
$previousPreference = $ErrorActionPreference
try {
    $ErrorActionPreference = 'Continue'
    $pages = & gh api "repos/$repo/pages" --jq .html_url 2>&1
    $pagesExitCode = $LASTEXITCODE
} finally {
    $ErrorActionPreference = $previousPreference
}
if ($pagesExitCode -ne 0) {
    if (($pages | Out-String) -notmatch 'HTTP 404') {
        throw ("Unable to query GitHub Pages: " + ($pages | Out-String))
    }
    Invoke-Gh api --method POST "repos/$repo/pages" -f 'source[branch]=main' -f 'source[path]=/' --jq .html_url
} else {
    Write-Host "Pages is already configured: $pages"
}
Write-Host 'GitHub Pages URL: https://whitebeard-85.github.io/yeonggeoljeon/'
Write-Host 'The first deployment may take several minutes.'