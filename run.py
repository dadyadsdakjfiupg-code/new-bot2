import os
import subprocess

print("Discord Bot launcher")
DISCORD_TOKEN = input("Token Discord: ").strip()
CLIENT_ID = input("Client ID: ").strip()
BOT_PREFIX = input("Prefixe (!): ").strip() or "!"
BOT_OWNER_IDS = input("Owner IDs (optionnel): ").strip()
ENABLE_PRIVILEGED_INTENTS = input("Activer privileged intents (true/false): ").strip() or "false"

env = os.environ.copy()
env["DISCORD_TOKEN"] = DISCORD_TOKEN
env["CLIENT_ID"] = CLIENT_ID
env["BOT_PREFIX"] = BOT_PREFIX
env["BOT_OWNER_IDS"] = BOT_OWNER_IDS
env["ENABLE_PRIVILEGED_INTENTS"] = ENABLE_PRIVILEGED_INTENTS

subprocess.run(["pnpm", "start"], env=env)
input("Appuie sur Entrée pour fermer...")
