import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";
import { Command } from "../../types.js";

export default {
  category: "music",
  name: "nowplaying",
  description: "Musique actuelle",
  data: new SlashCommandBuilder().setName("nowplaying").setDescription("Musique actuelle"),
  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply({ content: "Commande exécutée." });
  },
} as Command;
