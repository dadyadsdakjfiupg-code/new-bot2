import { config as dotenvConfig } from "dotenv";
import { Client, GatewayIntentBits, Collection } from "discord.js";
import { readdirSync, statSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath, pathToFileURL } from "url";
import { logger } from "./utils/logger.js";
import { BotClient, Command } from "./types.js";

dotenvConfig();
dotenvConfig({ path: join(process.cwd(), ".env") });

const __dirname = dirname(fileURLToPath(import.meta.url));

const DISCORD_TOKEN = process.env["DISCORD_TOKEN"] ?? process.env["NEW_BOT_TOKEN"];
if (!DISCORD_TOKEN) {
  logger.error("❌ Token manquant ! Définis DISCORD_TOKEN ou NEW_BOT_TOKEN dans le .env ou les variables d'environnement.");
  process.exit(1);
}

process.env["DISCORD_TOKEN"] = DISCORD_TOKEN;
process.env["NEW_BOT_TOKEN"] = process.env["NEW_BOT_TOKEN"] ?? DISCORD_TOKEN;

const PREFIX = process.env["BOT_PREFIX"] ?? "!";

const privilegedIntents: number[] = [];
if (process.env["ENABLE_PRIVILEGED_INTENTS"] === "true") {
  privilegedIntents.push(GatewayIntentBits.MessageContent, GatewayIntentBits.GuildMembers);
}

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.GuildVoiceStates,
    GatewayIntentBits.GuildMessageReactions,
    ...privilegedIntents,
  ],
}) as BotClient;

client.commands = new Collection<string, Command>();
client.aliases = new Collection<string, string>();
client.prefix = PREFIX;

const toModuleUrl = (filePath: string) => pathToFileURL(filePath).href;

const commandsPath = join(__dirname, "commands");
const commandEntries = readdirSync(commandsPath);

for (const entry of commandEntries) {
  const entryPath = join(commandsPath, entry);
  const stat = statSync(entryPath);

  if (stat.isDirectory()) {
    const files = readdirSync(entryPath).filter((f) => f.endsWith(".ts") || f.endsWith(".js"));
    for (const file of files) {
      await loadCommandFile(join(entryPath, file));
    }
  } else if (stat.isFile() && (entry.endsWith(".ts") || entry.endsWith(".js")) && entry !== "commands.ts" && entry !== "commands.js") {
    await loadCommandFile(entryPath);
  }
}

async function loadCommandFile(filePath: string) {
  try {
    const mod = await import(toModuleUrl(filePath));
    const exported = mod.default;

    const commands = Array.isArray(exported) ? exported : [exported];
    for (const command of commands) {
      if (command?.name) {
        client.commands.set(command.name, command);
        command.aliases?.forEach((alias: string) => client.aliases.set(alias, command.name));
        logger.info(`✅ ${command.name} chargée`);
      }
    }
  } catch (e) {
    logger.error({ err: e, file: filePath }, "Erreur de chargement commande");
  }
}

const eventsPath = join(__dirname, "events");
const eventFiles = readdirSync(eventsPath).filter((f) => f.endsWith(".ts") || f.endsWith(".js"));

for (const file of eventFiles) {
  const mod = await import(toModuleUrl(join(eventsPath, file)));
  const event = mod.default;
  if (event.once) {
    client.once(event.name, (...args) => event.execute(...args, client));
  } else {
    client.on(event.name, (...args) => event.execute(...args, client));
  }
  logger.info(`📡 Event chargé: ${event.name}`);
}

await client.login(DISCORD_TOKEN).catch((e) => {
  logger.error({ err: e }, "❌ Connexion Discord échouée");
  process.exit(1);
});

logger.info(`🤖 Bot démarré avec le préfixe "${PREFIX}" et ${client.commands.size} commandes !`);