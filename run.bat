@echo off
setlocal enabledelayedexpansion
title AMNESIA-BOT

echo.
echo  AMNESIA-BOT Launcher
echo  ====================
echo.

if not exist ".env" (
    echo  ERREUR : Fichier .env introuvable dans ce dossier !
    echo.
    echo  Cree un fichier .env avec :
    echo    DISCORD_TOKEN=ton_token
    echo    CLIENT_ID=ton_client_id
    echo.
    pause
    exit /b 1
)

echo  Chargement du fichier .env...

for /f "usebackq tokens=1,* delims==" %%A in (".env") do (
    set "varname=%%A"
    if not "!varname:~0,1!"=="#" (
        if not "%%B"=="" (
            set "%%A=%%B"
        )
    )
)

echo  Demarrage du bot...
echo.

pnpm run start

echo.
echo  Le bot s'est arrete.
pause
