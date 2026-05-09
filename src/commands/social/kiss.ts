import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";
import { Command } from "../../types.js";

export default {
  category: "social",
  name: "kiss",
  description: "Bisous",
  data: new SlashCommandBuilder().setName("kiss").setDescription("Bisous"),
  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply({ content: "Commande exécutée." });
  },
} as Command;
