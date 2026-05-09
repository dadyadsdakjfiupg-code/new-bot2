import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";
import { Command } from "../../types.js";

export default {
  category: "social",
  name: "suggest",
  description: "Faire une suggestion",
  data: new SlashCommandBuilder().setName("suggest").setDescription("Faire une suggestion")
      .addStringOption((option) => option.setName("suggestion").setDescription("Suggestion").setRequired(true)),
  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply({ content: "Commande exécutée." });
  },
} as Command;
