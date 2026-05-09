import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";
import { Command } from "../../types.js";

export default {
  category: "economy",
  name: "gamble",
  description: "Parier argent",
  data: new SlashCommandBuilder().setName("gamble").setDescription("Parier argent")
      .addIntegerOption((option) => option.setName("amount").setDescription("Montant").setRequired(true)),
  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply({ content: "Commande exécutée." });
  },
} as Command;
