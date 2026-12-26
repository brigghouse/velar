# Guarda en GitHub los cuatro secretos que necesita el flujo «TestFlight».
# Lo ejecuta el titular de la cuenta de Apple en su propio ordenador. No imprime ni copia la clave.
#   powershell -ExecutionPolicy Bypass -File tools\secretos-testflight.ps1
$ErrorActionPreference = 'Stop'
$repo = 'brigghouse/velar'
$p8 = (Read-Host 'Ruta del archivo AuthKey_XXXXXXXXXX.p8').Trim('"')
if (-not (Test-Path -LiteralPath $p8)) { throw 'No encuentro ese archivo.' }
$id = if ((Split-Path $p8 -Leaf) -match '^AuthKey_([A-Z0-9]{10})\.p8$') { $Matches[1] } else { Read-Host 'Key ID (10 caracteres)' }
$emisor = Read-Host 'Issuer ID (App Store Connect, Usuarios y accesos, Integraciones)'
$equipo = Read-Host 'Team ID (developer.apple.com, Membership, 10 caracteres)'
[Convert]::ToBase64String([IO.File]::ReadAllBytes((Resolve-Path -LiteralPath $p8))) | gh secret set ASC_KEY_P8_BASE64 -R $repo
$id | gh secret set ASC_KEY_ID -R $repo
$emisor.Trim() | gh secret set ASC_ISSUER_ID -R $repo
$equipo.Trim() | gh secret set APPLE_TEAM_ID -R $repo
gh secret list -R $repo
Write-Host 'Listo. Ahora: gh workflow run testflight.yml -R brigghouse/velar'
