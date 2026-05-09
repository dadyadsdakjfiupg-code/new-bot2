import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";
import { Command } from "../../types.js";

export default {
  category: "other",
  name: "manga",
  description: "Infos manga",
  data: new SlashCommandBuilder().setName("manga").setDescription("Infos manga")
      .addStringOption((option) => option.setName("query").setDescription("Nom du manga").setRequired(true)),
  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply({ content: "Commande exécutée." });
  },
} as Command;
