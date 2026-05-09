import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";
import { Command } from "../../types.js";

export default {
  category: "other",
  name: "news",
  description: "Actualités",
  data: new SlashCommandBuilder().setName("news").setDescription("Actualités")
      .addStringOption((option) => option.setName("topic").setDescription("Sujet")),
  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply({ content: "Commande exécutée." });
  },
} as Command;
