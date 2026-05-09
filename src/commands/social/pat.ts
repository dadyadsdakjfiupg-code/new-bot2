import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";
import { Command } from "../../types.js";

export default {
  category: "social",
  name: "pat",
  description: "Caresse",
  data: new SlashCommandBuilder().setName("pat").setDescription("Caresse"),
  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply({ content: "Commande exécutée." });
  },
} as Command;
