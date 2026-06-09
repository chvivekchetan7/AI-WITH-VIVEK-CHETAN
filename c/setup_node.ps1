$nodeDir = "C:\Users\VIVEK\Downloads\c\.node"
if (!(Test-Path $nodeDir)) {
    New-Item -ItemType Directory -Force -Path $nodeDir
}
$zipPath = "$nodeDir\node.zip"

if (Test-Path $zipPath) {
    Write-Host "Removing existing zip..."
    Remove-Item -Force $zipPath
}

$extractedDir = "$nodeDir\node-v20.11.1-win-x64"
if (Test-Path $extractedDir) {
    Write-Host "Removing existing extracted directory..."
    Remove-Item -Recururse -Force $extractedDir -ErrorAction SilentlyContinue
}

Write-Host "Downloading Node.js using Start-BitsTransfer..."
Start-BitsTransfer -Source "https://nodejs.org/dist/v20.11.1/node-v20.11.1-win-x64.zip" -Destination $zipPath

Write-Host "Extracting Node.js..."
Expand-Archive -Path $zipPath -DestinationPath $nodeDir -Force

Write-Host "Node.js environment check:"
if (Test-Path "$extractedDir\node.exe") {
    & "$extractedDir\node.exe" -v
    & "$extractedDir\npm.cmd" -v
} else {
    Write-Host "node.exe still not found!"
}
