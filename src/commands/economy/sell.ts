import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";
import { Command } from "../../types.js";

export default {
  category: "economy",
  name: "sell",
  description: "Vendre un objet",
  data: new SlashCommandBuilder().setName("sell").setDescription("Vendre un objet")
      .addStringOption((option) => option.setName("item").setDescription("Objet").setRequired(true)),
  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply({ content: "Commande exécutée." });
  },
} as Command;
