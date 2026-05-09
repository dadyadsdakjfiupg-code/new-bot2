import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";
import { Command } from "../../types.js";

export default {
  category: "economy",
  name: "daily",
  description: "Récompense quotidienne",
  data: new SlashCommandBuilder().setName("daily").setDescription("Récompense quotidienne"),
  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply({ content: "Commande exécutée." });
  },
} as Command;
