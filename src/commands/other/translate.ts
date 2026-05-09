import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";
import { Command } from "../../types.js";

export default {
  category: "other",
  name: "translate",
  description: "Traduire texte",
  data: new SlashCommandBuilder().setName("translate").setDescription("Traduire texte")
      .addStringOption((option) => option.setName("text").setDescription("Texte à traduire").setRequired(true))
      .addStringOption((option) => option.setName("to").setDescription("Langue cible")),
  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply({ content: "Commande exécutée." });
  },
} as Command;
