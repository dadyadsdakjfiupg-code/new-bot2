import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";
import { Command } from "../../types.js";

export default {
  category: "fun",
  name: "giveaway",
  description: "Lancer un giveaway",
  data: new SlashCommandBuilder().setName("giveaway").setDescription("Lancer un giveaway"),
  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply({ content: "Commande exécutée." });
  },
} as Command;
