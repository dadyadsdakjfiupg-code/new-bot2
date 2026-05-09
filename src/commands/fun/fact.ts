import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";
import { Command } from "../../types.js";

export default {
  category: "fun",
  name: "fact",
  description: "Fun fact",
  data: new SlashCommandBuilder().setName("fact").setDescription("Fun fact"),
  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply({ content: "Commande exécutée." });
  },
} as Command;
