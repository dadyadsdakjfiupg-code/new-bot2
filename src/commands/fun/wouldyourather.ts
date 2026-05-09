import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";
import { Command } from "../../types.js";

export default {
  category: "fun",
  name: "wouldyourather",
  description: "Tu préfères",
  data: new SlashCommandBuilder().setName("wouldyourather").setDescription("Tu préfères"),
  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply({ content: "Commande exécutée." });
  },
} as Command;
