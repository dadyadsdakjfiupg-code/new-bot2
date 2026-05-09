import { mkdirSync, writeFileSync, rmSync, existsSync } from "fs";
import { join } from "path";

const root = process.cwd();
const commandsRoot = join(root, "src", "commands");
const categories = [
  "general",
  "moderation",
  "misc",
  "tickets",
  "social",
  "economy",
  "fun",
  "music",
  "other",
];

if (existsSync(join(commandsRoot, "commands.ts"))) {
  rmSync(join(commandsRoot, "commands.ts"), { force: true });
}

for (const category of categories) {
  const dir = join(commandsRoot, category);
  mkdirSync(dir, { recursive: true });
}

const commandDefinitions = [
  { name: "help", category: "general", description: "Affiche toutes les commandes" },
  { name: "ping", category: "general", description: "Vérifie la latence du bot" },
  { name: "userinfo", category: "general", description: "Infos d’un utilisateur", options: [{ type: "user", name: "user", description: "Utilisateur cible", required: false }] },
  { name: "serverinfo", category: "general", description: "Infos du serveur" },
  { name: "avatar", category: "general", description: "Affiche l’avatar", options: [{ type: "user", name: "user", description: "Utilisateur cible", required: false }] },
  { name: "banner", category: "general", description: "Affiche la bannière", options: [{ type: "user", name: "user", description: "Utilisateur cible", required: false }] },
  { name: "roles", category: "general", description: "Liste les rôles" },
  { name: "botinfo", category: "general", description: "Infos du bot" },
  { name: "invite", category: "general", description: "Lien d’invitation" },
  { name: "support", category: "general", description: "Serveur support" },
  { name: "kick", category: "moderation", description: "Expulser un membre", options: [{ type: "user", name: "user", description: "Membre à expulser", required: true }, { type: "string", name: "reason", description: "Raison", required: false }], permissions: true },
  { name: "ban", category: "moderation", description: "Bannir un membre", options: [{ type: "user", name: "user", description: "Membre à bannir", required: true }, { type: "string", name: "reason", description: "Raison", required: false }], permissions: true },
  { name: "unban", category: "moderation", description: "Débannir un membre", options: [{ type: "string", name: "user_id", description: "ID du membre", required: true }], permissions: true },
  { name: "mute", category: "moderation", description: "Rendre muet un membre", options: [{ type: "user", name: "user", description: "Membre à rendre muet", required: true }, { type: "string", name: "reason", description: "Raison", required: false }], permissions: true },
  { name: "unmute", category: "moderation", description: "Retirer le mute", options: [{ type: "user", name: "user", description: "Membre à démute", required: true }], permissions: true },
  { name: "warn", category: "moderation", description: "Avertir un membre", options: [{ type: "user", name: "user", description: "Membre à avertir", required: true }, { type: "string", name: "reason", description: "Raison", required: false }], permissions: true },
  { name: "warnings", category: "moderation", description: "Voir les warns", options: [{ type: "user", name: "user", description: "Membre ciblé", required: false }] },
  { name: "clearwarns", category: "moderation", description: "Supprimer les warns", options: [{ type: "user", name: "user", description: "Membre cible", required: true }], permissions: true },
  { name: "clear", category: "moderation", description: "Supprimer des messages", options: [{ type: "integer", name: "amount", description: "Nombre de messages", required: true }], permissions: true },
  { name: "slowmode", category: "moderation", description: "Activer le slowmode", options: [{ type: "integer", name: "seconds", description: "Secondes", required: true }], permissions: true },
  { name: "lock", category: "moderation", description: "Verrouiller un salon", permissions: true },
  { name: "unlock", category: "moderation", description: "Déverrouiller un salon", permissions: true },
  { name: "nuke", category: "moderation", description: "Reset un salon", permissions: true },
  { name: "nick", category: "moderation", description: "Changer le pseudo", options: [{ type: "user", name: "user", description: "Membre cible", required: true }, { type: "string", name: "nickname", description: "Nouveau pseudo", required: true }], permissions: true },
  { name: "roleadd", category: "moderation", description: "Ajouter un rôle", options: [{ type: "user", name: "user", description: "Membre cible", required: true }, { type: "role", name: "role", description: "Rôle", required: true }], permissions: true },
  { name: "roleremove", category: "moderation", description: "Retirer un rôle", options: [{ type: "user", name: "user", description: "Membre cible", required: true }, { type: "role", name: "role", description: "Rôle", required: true }], permissions: true },
  { name: "giveaway", category: "fun", description: "Lancer un giveaway" },
  { name: "reroll", category: "fun", description: "Reroll giveaway" },
  { name: "afk", category: "social", description: "Mode AFK", options: [{ type: "string", name: "reason", description: "Raison", required: false }] },
  { name: "snipe", category: "social", description: "Voir le dernier message supprimé" },
  { name: "editsnipe", category: "social", description: "Voir le dernier message modifié" },
  { name: "remind", category: "misc", description: "Créer un rappel", options: [{ type: "string", name: "message", description: "Message du rappel", required: true }, { type: "string", name: "time", description: "Quand", required: true }] },
  { name: "timer", category: "misc", description: "Lancer un chrono", options: [{ type: "string", name: "duration", description: "Durée", required: true }] },
  { name: "countdown", category: "misc", description: "Compte à rebours", options: [{ type: "string", name: "duration", description: "Durée", required: true }] },
  { name: "ticket", category: "tickets", description: "Ouvrir un ticket" },
  { name: "close", category: "tickets", description: "Fermer ticket" },
  { name: "suggest", category: "social", description: "Faire une suggestion", options: [{ type: "string", name: "suggestion", description: "Suggestion", required: true }] },
  { name: "confess", category: "social", description: "Confession anonyme", options: [{ type: "string", name: "message", description: "Confession", required: true }] },
  { name: "level", category: "economy", description: "Voir son niveau", options: [{ type: "user", name: "user", description: "Utilisateur cible", required: false }] },
  { name: "rank", category: "economy", description: "Voir son rank", options: [{ type: "user", name: "user", description: "Utilisateur cible", required: false }] },
  { name: "leaderboard", category: "economy", description: "Classement XP" },
  { name: "daily", category: "economy", description: "Récompense quotidienne" },
  { name: "work", category: "economy", description: "Gagner de l’argent" },
  { name: "crime", category: "economy", description: "Mini jeu économie" },
  { name: "balance", category: "economy", description: "Voir argent", options: [{ type: "user", name: "user", description: "Utilisateur cible", required: false }] },
  { name: "pay", category: "economy", description: "Payer un membre", options: [{ type: "user", name: "user", description: "Membre cible", required: true }, { type: "integer", name: "amount", description: "Montant", required: true }] },
  { name: "shop", category: "economy", description: "Boutique" },
  { name: "inventory", category: "economy", description: "Inventaire" },
  { name: "buy", category: "economy", description: "Acheter un objet", options: [{ type: "string", name: "item", description: "Objet", required: true }] },
  { name: "sell", category: "economy", description: "Vendre un objet", options: [{ type: "string", name: "item", description: "Objet", required: true }] },
  { name: "gamble", category: "economy", description: "Parier argent", options: [{ type: "integer", name: "amount", description: "Montant", required: true }] },
  { name: "coinflip", category: "fun", description: "Pile ou face", options: [{ type: "integer", name: "amount", description: "Montant", required: false }] },
  { name: "slots", category: "fun", description: "Machine à sous", options: [{ type: "integer", name: "amount", description: "Montant", required: false }] },
  { name: "blackjack", category: "fun", description: "Blackjack", options: [{ type: "integer", name: "amount", description: "Montant", required: true }] },
  { name: "roulette", category: "fun", description: "Roulette", options: [{ type: "integer", name: "amount", description: "Montant", required: true }] },
  { name: "rob", category: "economy", description: "Voler quelqu’un", options: [{ type: "user", name: "user", description: "Membre à voler", required: true }] },
  { name: "marry", category: "social", description: "Marier un membre", options: [{ type: "user", name: "user", description: "Membre à marier", required: true }] },
  { name: "divorce", category: "social", description: "Divorcer" },
  { name: "ship", category: "social", description: "Compatibilité amour", options: [{ type: "user", name: "user1", description: "Premier membre", required: true }, { type: "user", name: "user2", description: "Deuxième membre", required: false }] },
  { name: "hug", category: "social", description: "Câlin" },
  { name: "kiss", category: "social", description: "Bisous" },
  { name: "slap", category: "social", description: "Giflé" },
  { name: "pat", category: "social", description: "Caresse" },
  { name: "cry", category: "social", description: "Réaction triste" },
  { name: "laugh", category: "social", description: "Réaction drôle" },
  { name: "meme", category: "fun", description: "Meme aléatoire" },
  { name: "8ball", category: "fun", description: "Boule magique", options: [{ type: "string", name: "question", description: "Question", required: true }] },
  { name: "joke", category: "fun", description: "Blague aléatoire" },
  { name: "quote", category: "fun", description: "Citation" },
  { name: "fact", category: "fun", description: "Fun fact" },
  { name: "wouldyourather", category: "fun", description: "Tu préfères" },
  { name: "truth", category: "fun", description: "Action vérité" },
  { name: "dare", category: "fun", description: "Action défi" },
  { name: "rps", category: "fun", description: "Pierre feuille ciseaux", options: [{ type: "string", name: "choice", description: "Pierre feuille ou ciseaux", required: false, choices: ["rock", "paper", "scissors"] }] },
  { name: "tictactoe", category: "fun", description: "Morpion" },
  { name: "hangman", category: "fun", description: "Pendu" },
  { name: "music", category: "music", description: "Commandes musique", music: true },
  { name: "lyrics", category: "music", description: "Paroles musique", options: [{ type: "string", name: "song", description: "Titre de la chanson", required: false }] },
  { name: "nowplaying", category: "music", description: "Musique actuelle" },
  { name: "anime", category: "other", description: "Infos anime", options: [{ type: "string", name: "query", description: "Nom de l'anime", required: true }] },
  { name: "manga", category: "other", description: "Infos manga", options: [{ type: "string", name: "query", description: "Nom du manga", required: true }] },
  { name: "weather", category: "other", description: "Météo", options: [{ type: "string", name: "location", description: "Lieu", required: true }] },
  { name: "translate", category: "other", description: "Traduire texte", options: [{ type: "string", name: "text", description: "Texte à traduire", required: true }, { type: "string", name: "to", description: "Langue cible", required: false }] },
  { name: "calculator", category: "other", description: "Calculatrice", options: [{ type: "string", name: "expression", description: "Expression à calculer", required: true }] },
  { name: "crypto", category: "other", description: "Prix crypto", options: [{ type: "string", name: "symbol", description: "Symbole crypto", required: false }] },
  { name: "news", category: "other", description: "Actualités", options: [{ type: "string", name: "topic", description: "Sujet", required: false }] },
  { name: "image", category: "other", description: "Image IA", options: [{ type: "string", name: "prompt", description: "Prompt de l'image", required: true }] },
  { name: "profile", category: "other", description: "Profil personnalisé", options: [{ type: "user", name: "user", description: "Utilisateur cible", required: false }] },
  { name: "setup", category: "other", description: "Configuration complète du bot" },
];

const makeBuilder = (name, description, options = [], music = false) => {
  let builder = `new SlashCommandBuilder().setName(\"${name}\").setDescription(\"${description}\")`;
  for (const option of options) {
    const required = option.required ? ".setRequired(true)" : "";
    if (option.type === "string") {
      builder += `\n      .addStringOption((option) => option.setName(\"${option.name}\").setDescription(\"${option.description}\")${required})`;
      if (option.choices) {
        for (const choice of option.choices) {
          builder += `\n        .addChoices({ name: \"${choice}\", value: \"${choice}\" })`;
        }
        builder += `)`;
      }
    } else if (option.type === "user") {
      builder += `\n      .addUserOption((option) => option.setName(\"${option.name}\").setDescription(\"${option.description}\")${required})`;
    } else if (option.type === "integer") {
      builder += `\n      .addIntegerOption((option) => option.setName(\"${option.name}\").setDescription(\"${option.description}\")${required})`;
    } else if (option.type === "role") {
      builder += `\n      .addRoleOption((option) => option.setName(\"${option.name}\").setDescription(\"${option.description}\")${required})`;
    }
  }
  if (music) {
    builder += `\n      .addSubcommand((sub) => sub.setName(\"play\").setDescription(\"Jouer de la musique\").addStringOption((option) => option.setName(\"query\").setDescription(\"Titre ou lien\").setRequired(true)))`;
    builder += `\n      .addSubcommand((sub) => sub.setName(\"stop\").setDescription(\"Arrêter la musique\"))`;
    builder += `\n      .addSubcommand((sub) => sub.setName(\"skip\").setDescription(\"Passer la musique\"))`;
    builder += `\n      .addSubcommand((sub) => sub.setName(\"queue\").setDescription(\"Afficher la file d'attente\"))`;
    builder += `\n      .addSubcommand((sub) => sub.setName(\"pause\").setDescription(\"Mettre en pause\"))`;
    builder += `\n      .addSubcommand((sub) => sub.setName(\"resume\").setDescription(\"Reprendre la musique\"))`;
    builder += `\n      .addSubcommand((sub) => sub.setName(\"volume\").setDescription(\"Régler le volume\").addIntegerOption((option) => option.setName(\"value\").setDescription(\"Volume 0-100\").setRequired(true)))`;
    builder += `\n      .addSubcommand((sub) => sub.setName(\"loop\").setDescription(\"Activer/désactiver la boucle\"))`;
  }
  return builder;
};

const commandsByCategory = commandDefinitions.reduce((acc, def) => {
  acc[def.category] = acc[def.category] || [];
  acc[def.category].push(def);
  return acc;
}, {});

const buildOptions = (options) => {
  if (!options?.length) return null;
  return `const target = ${options.some((o) => o.type === "user") ? "interaction.options.getUser(\"user\") ?? interaction.user" : "null"};`;
};

for (const def of commandDefinitions) {
  const dir = join(commandsRoot, def.category);
  const file = join(dir, `${def.name}.ts`);
  const permissionImport = def.permissions ? ", PermissionFlagsBits" : "";
  let builder = makeBuilder(def.name, def.description, def.options, def.music);
  let executeBody = "await interaction.reply({ content: \"Commande exécutée.\" });";

  if (def.name === "help") {
    executeBody = `const commands = Array.from((interaction.client as any).commands.values()).map((cmd: any) => \`/\${cmd.name} — \${cmd.description}\`).sort();\n      await interaction.reply({ content: commands.join("\\n"), ephemeral: true });`;
  }
  if (def.name === "ping") {
    executeBody = `const sent = await interaction.reply({ content: \"Pinging...\", fetchReply: true });\n      const latency = sent.createdTimestamp - interaction.createdTimestamp;\n      const apiLatency = interaction.client.ws.ping;\n      await interaction.editReply({ content: \`Pong ! Latence : \${latency}ms | API : \${apiLatency}ms\` });`;
  }
  if (def.name === "avatar") {
    executeBody = `const user = interaction.options.getUser(\"user\") ?? interaction.user;\n      await interaction.reply({ content: user.displayAvatarURL({ forceStatic: false, size: 1024 }) });`;
  }
  if (def.name === "banner") {
    executeBody = `const user = interaction.options.getUser(\"user\") ?? interaction.user;\n      const fetched = await user.fetch();\n      const banner = fetched.bannerURL({ forceStatic: false, size: 1024 });\n      await interaction.reply({ content: banner ?? \"Aucune bannière détectée.\" });`;
  }
  if (def.name === "music") {
    executeBody = `const subcommand = interaction.options.getSubcommand();\n      await interaction.reply({ content: \`Commande musique : \${subcommand}\` });`;
  }
  if (def.name === "support") {
    executeBody = `await interaction.reply({ content: process.env.SUPPORT_URL ?? \"https://discord.gg/support\" });`;
  }
  if (def.name === "invite") {
    executeBody = `await interaction.reply({ content: process.env.INVITE_URL ?? \`https://discord.com/oauth2/authorize?client_id=\${process.env.NEW_CLIENT_ID ?? \"YOUR_CLIENT_ID\"}&scope=bot%20applications.commands&permissions=8\` });`;
  }

  const optionsCode = def.options
    ? def.options
        .map((option) => {
          const required = option.required ? ".setRequired(true)" : "";
          if (option.type === "string")
            return `\n      .addStringOption((option) => option.setName(\"${option.name}\").setDescription(\"${option.description}\")${required}${option.choices ? option.choices.map((choice) => `\n        .addChoices({ name: \"${choice}\", value: \"${choice}\" })`).join("") : ""})`;
          if (option.type === "user")
            return `\n      .addUserOption((option) => option.setName(\"${option.name}\").setDescription(\"${option.description}\")${required})`;
          if (option.type === "integer")
            return `\n      .addIntegerOption((option) => option.setName(\"${option.name}\").setDescription(\"${option.description}\")${required})`;
          if (option.type === "role")
            return `\n      .addRoleOption((option) => option.setName(\"${option.name}\").setDescription(\"${option.description}\")${required})`;
          return "";
        })
        .join("")
    : "";

  if (!def.music) {
    builder = `new SlashCommandBuilder().setName(\"${def.name}\").setDescription(\"${def.description}\")${optionsCode}`;
  }

  const content = `import { SlashCommandBuilder, ChatInputCommandInteraction${permissionImport} } from \"discord.js\";\nimport { Command } from \"../../types.js\";\n\nexport default {
  category: \"${def.category}\",
  name: \"${def.name}\",
  description: \"${def.description}\",
  data: ${builder},${def.permissions ? "\n  defaultMemberPermissions: PermissionFlagsBits.ManageGuild," : ""}
  async execute(interaction: ChatInputCommandInteraction) {
    ${executeBody}
  },
} as Command;\n`;
  writeFileSync(file, content, { encoding: "utf8" });
}

console.log("Commandes générées dans src/commands/*");
