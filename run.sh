#!/usr/bin/env bash
read -p "Token Discord: " DISCORD_TOKEN
read -p "Client ID: " CLIENT_ID
read -p "Prefixe (!): " BOT_PREFIX
BOT_PREFIX=${BOT_PREFIX:-!}
read -p "Owner IDs (optionnel): " BOT_OWNER_IDS
read -p "Activer privileged intents (true/false): " ENABLE_PRIVILEGED_INTENTS
ENABLE_PRIVILEGED_INTENTS=${ENABLE_PRIVILEGED_INTENTS:-false}
export DISCORD_TOKEN CLIENT_ID BOT_PREFIX BOT_OWNER_IDS ENABLE_PRIVILEGED_INTENTS
pnpm start
read -n 1 -s -r -p "Appuie sur une touche pour fermer..."
