import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";
import { Command } from "../../types.js";

export default {
  category: "fun",
  name: "roulette",
  description: "Roulette",
  data: new SlashCommandBuilder().setName("roulette").setDescription("Roulette")
      .addIntegerOption((option) => option.setName("amount").setDescription("Montant").setRequired(true)),
  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply({ content: "Commande exécutée." });
  },
} as Command;
