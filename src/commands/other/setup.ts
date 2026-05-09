import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";
import { Command } from "../../types.js";

export default {
  category: "other",
  name: "setup",
  description: "Configuration complète du bot",
  data: new SlashCommandBuilder().setName("setup").setDescription("Configuration complète du bot"),
  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply({ content: "Commande exécutée." });
  },
} as Command;
