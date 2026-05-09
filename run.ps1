Write-Host ""
Write-Host "  AMNESIA-BOT Launcher" -ForegroundColor Cyan
Write-Host "  ====================" -ForegroundColor Cyan
Write-Host ""

if (-not (Test-Path ".env")) {
    Write-Host "  ERREUR : Fichier .env introuvable !" -ForegroundColor Red
    Write-Host ""
    Write-Host "  Cree un fichier .env avec :"
    Write-Host "    DISCORD_TOKEN=ton_token"
    Write-Host "    CLIENT_ID=ton_client_id"
    Read-Host "Appuie sur Entree pour quitter"
    exit 1
}

Write-Host "  Chargement du fichier .env..." -ForegroundColor Yellow

Get-Content ".env" | ForEach-Object {
    $line = $_.Trim()
    if ($line -and -not $line.StartsWith("#") -and $line -match "^([^=]+)=(.*)$") {
        $name = $matches[1].Trim()
        $value = $matches[2].Trim()
        [System.Environment]::SetEnvironmentVariable($name, $value, "Process")
    }
}

if (-not $env:DISCORD_TOKEN) {
    Write-Host "  ERREUR : DISCORD_TOKEN manquant dans le .env !" -ForegroundColor Red
    Read-Host "Appuie sur Entree pour quitter"
    exit 1
}

Write-Host "  Token charge, demarrage du bot..." -ForegroundColor Green
Write-Host ""

pnpm run start

Write-Host ""
Write-Host "Le bot s'est arrete." -ForegroundColor Yellow
Read-Host "Appuie sur Entree pour fermer"
