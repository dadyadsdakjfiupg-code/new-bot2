import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";
import { Command } from "../../types.js";

export default {
  category: "economy",
  name: "pay",
  description: "Payer un membre",
  data: new SlashCommandBuilder().setName("pay").setDescription("Payer un membre")
      .addUserOption((option) => option.setName("user").setDescription("Membre cible").setRequired(true))
      .addIntegerOption((option) => option.setName("amount").setDescription("Montant").setRequired(true)),
  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply({ content: "Commande exécutée." });
  },
} as Command;
