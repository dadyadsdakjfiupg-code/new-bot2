import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";
import { Command } from "../../types.js";

export default {
  category: "fun",
  name: "tictactoe",
  description: "Morpion",
  data: new SlashCommandBuilder().setName("tictactoe").setDescription("Morpion"),
  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply({ content: "Commande exécutée." });
  },
} as Command;
