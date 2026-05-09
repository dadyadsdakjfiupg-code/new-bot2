import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";
import { Command } from "../../types.js";

export default {
  category: "other",
  name: "anime",
  description: "Infos anime",
  data: new SlashCommandBuilder().setName("anime").setDescription("Infos anime")
      .addStringOption((option) => option.setName("query").setDescription("Nom de l'anime").setRequired(true)),
  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply({ content: "Commande exécutée." });
  },
} as Command;
