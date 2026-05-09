import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";
import { Command } from "../../types.js";

export default {
  category: "fun",
  name: "blackjack",
  description: "Blackjack",
  data: new SlashCommandBuilder().setName("blackjack").setDescription("Blackjack")
      .addIntegerOption((option) => option.setName("amount").setDescription("Montant").setRequired(true)),
  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply({ content: "Commande exécutée." });
  },
} as Command;
