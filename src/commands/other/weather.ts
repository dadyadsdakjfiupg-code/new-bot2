import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";
import { Command } from "../../types.js";

export default {
  category: "other",
  name: "weather",
  description: "Météo",
  data: new SlashCommandBuilder().setName("weather").setDescription("Météo")
      .addStringOption((option) => option.setName("location").setDescription("Lieu").setRequired(true)),
  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply({ content: "Commande exécutée." });
  },
} as Command;
