import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";
import { Command } from "../../types.js";

export default {
  category: "other",
  name: "calculator",
  description: "Calculatrice",
  data: new SlashCommandBuilder().setName("calculator").setDescription("Calculatrice")
      .addStringOption((option) => option.setName("expression").setDescription("Expression à calculer").setRequired(true)),
  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply({ content: "Commande exécutée." });
  },
} as Command;
