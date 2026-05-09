import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";
import { Command } from "../../types.js";

export default {
  category: "music",
  name: "lyrics",
  description: "Paroles musique",
  data: new SlashCommandBuilder().setName("lyrics").setDescription("Paroles musique")
      .addStringOption((option) => option.setName("song").setDescription("Titre de la chanson")),
  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply({ content: "Commande exécutée." });
  },
} as Command;
