$ErrorActionPreference = "Stop"

$projectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$bundledNode = Join-Path $env:USERPROFILE ".cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe"

if (Get-Command node -ErrorAction SilentlyContinue) {
  node "$projectRoot\server\index.js"
} elseif (Test-Path -LiteralPath $bundledNode) {
  & $bundledNode "$projectRoot\server\index.js"
} else {
  Write-Host "Node.js is not installed or available on PATH."
  Write-Host "Install Node.js, then run: npm start"
  exit 1
}
