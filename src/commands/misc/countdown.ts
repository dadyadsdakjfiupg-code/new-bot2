import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";
import { Command } from "../../types.js";

export default {
  category: "misc",
  name: "countdown",
  description: "Compte à rebours",
  data: new SlashCommandBuilder().setName("countdown").setDescription("Compte à rebours")
      .addStringOption((option) => option.setName("duration").setDescription("Durée").setRequired(true)),
  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply({ content: "Commande exécutée." });
  },
} as Command;
