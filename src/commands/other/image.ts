import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";
import { Command } from "../../types.js";

export default {
  category: "other",
  name: "image",
  description: "Image IA",
  data: new SlashCommandBuilder().setName("image").setDescription("Image IA")
      .addStringOption((option) => option.setName("prompt").setDescription("Prompt de l'image").setRequired(true)),
  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply({ content: "Commande exécutée." });
  },
} as Command;
