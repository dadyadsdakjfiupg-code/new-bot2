import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";
import { Command } from "../../types.js";

export default {
  category: "fun",
  name: "8ball",
  description: "Boule magique",
  data: new SlashCommandBuilder().setName("8ball").setDescription("Boule magique")
      .addStringOption((option) => option.setName("question").setDescription("Question").setRequired(true)),
  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply({ content: "Commande exécutée." });
  },
} as Command;
