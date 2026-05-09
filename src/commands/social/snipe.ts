import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";
import { Command } from "../../types.js";

export default {
  category: "social",
  name: "snipe",
  description: "Voir le dernier message supprimé",
  data: new SlashCommandBuilder().setName("snipe").setDescription("Voir le dernier message supprimé"),
  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply({ content: "Commande exécutée." });
  },
} as Command;
