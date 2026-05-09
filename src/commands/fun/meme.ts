import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";
import { Command } from "../../types.js";

export default {
  category: "fun",
  name: "meme",
  description: "Meme aléatoire",
  data: new SlashCommandBuilder().setName("meme").setDescription("Meme aléatoire"),
  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply({ content: "Commande exécutée." });
  },
} as Command;
