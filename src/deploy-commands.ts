import "dotenv/config";

import { REST } from "discord.js";
import { Routes } from "discord-api-types/v10";
import { readdirSync, statSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath, pathToFileURL } from "url";
import { logger } from "./utils/logger.js";

const __dirname = dirname(fileURLToPath(import.meta.url));

const DISCORD_TOKEN = process.env.NEW_BOT_TOKEN;
const CLIENT_ID = process.env.NEW_CLIENT_ID;
const GUILD_ID = process.env.GUILD_ID;

if (!DISCORD_TOKEN || !CLIENT_ID) {
  logger.error("DISCORD_TOKEN et CLIENT_ID sont requis !");
  process.exit(1);
}

const commands: any[] = [];
const commandsPath = join(__dirname, "commands");
const commandEntries = readdirSync(commandsPath);

for (const entry of commandEntries) {
  const entryPath = join(commandsPath, entry);
  const stat = statSync(entryPath);

  if (stat.isDirectory()) {
    const files = readdirSync(entryPath).filter(
      (f) => f.endsWith(".ts")
    );
    for (const file of files) {
      await loadCommandFile(join(entryPath, file));
    }
  } else if (stat.isFile() && entry.endsWith(".ts") && entry !== "commands.ts") {
    await loadCommandFile(entryPath);
  }
}

async function loadCommandFile(filePath: string) {
  try {
    const mod = await import(pathToFileURL(filePath).href);
    const exported = mod.default;
    const commandsToRegister = Array.isArray(exported) ? exported : [exported];

    for (const command of commandsToRegister) {
      if (command?.data) {
        commands.push(command.data.toJSON());
        logger.info(`✅ Commande chargée: ${command.name}`);
      } else {
        logger.warn(`⚠️ Commande invalide: ${filePath}`);
      }
    }
  } catch (e) {
    logger.error({ err: e }, `Erreur lors du chargement de ${filePath}`);
  }
}

const rest = new REST({ version: "10" }).setToken(DISCORD_TOKEN);

const MAX_DISCORD_COMMANDS = 100;
if (commands.length > MAX_DISCORD_COMMANDS) {
  logger.error(
    `❌ Impossible de déployer ${commands.length} commandes. Discord limite le nombre de commandes à ${MAX_DISCORD_COMMANDS} par application. ` +
      "Réduis les commandes slash ou utilise un système de commandes préfixées/subcommandes."
  );
  process.exit(1);
}

(async () => {
  try {
    logger.info(`📤 Déploiement de ${commands.length} commandes...`);

    if (GUILD_ID) {
      await rest.put(
        Routes.applicationGuildCommands(CLIENT_ID, GUILD_ID),
        { body: commands }
      );

      logger.info(`✅ Commandes déployées sur serveur ${GUILD_ID}`);
    } else {
      await rest.put(
        Routes.applicationCommands(CLIENT_ID),
        { body: commands }
      );

      logger.info(`✅ Commandes déployées globalement`);
    }
  } catch (e) {
    logger.error({ err: e }, "Erreur lors du déploiement des commandes");
  }
})();