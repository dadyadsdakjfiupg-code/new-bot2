import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";
import { Command } from "../../types.js";

export default {
  category: "fun",
  name: "coinflip",
  description: "Pile ou face",
  data: new SlashCommandBuilder().setName("coinflip").setDescription("Pile ou face")
      .addIntegerOption((option) => option.setName("amount").setDescription("Montant")),
  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply({ content: "Commande exécutée." });
  },
} as Command;
