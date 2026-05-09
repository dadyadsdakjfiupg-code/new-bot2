import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";
import { Command } from "../../types.js";

export default {
  category: "economy",
  name: "leaderboard",
  description: "Classement XP",
  data: new SlashCommandBuilder().setName("leaderboard").setDescription("Classement XP"),
  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply({ content: "Commande exécutée." });
  },
} as Command;
