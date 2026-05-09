import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";
import { Command } from "../../types.js";

export default {
  category: "tickets",
  name: "ticket",
  description: "Ouvrir un ticket",
  data: new SlashCommandBuilder().setName("ticket").setDescription("Ouvrir un ticket"),
  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply({ content: "Commande exécutée." });
  },
} as Command;
