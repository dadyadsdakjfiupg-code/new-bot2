import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";
import { Command } from "../../types.js";

export default {
  category: "economy",
  name: "crime",
  description: "Mini jeu économie",
  data: new SlashCommandBuilder().setName("crime").setDescription("Mini jeu économie"),
  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply({ content: "Commande exécutée." });
  },
} as Command;
