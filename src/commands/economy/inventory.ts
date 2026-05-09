import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";
import { Command } from "../../types.js";

export default {
  category: "economy",
  name: "inventory",
  description: "Inventaire",
  data: new SlashCommandBuilder().setName("inventory").setDescription("Inventaire"),
  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply({ content: "Commande exécutée." });
  },
} as Command;
