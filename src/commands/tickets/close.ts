import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";
import { Command } from "../../types.js";

export default {
  category: "tickets",
  name: "close",
  description: "Fermer ticket",
  data: new SlashCommandBuilder().setName("close").setDescription("Fermer ticket"),
  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply({ content: "Commande exécutée." });
  },
} as Command;
