import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";
import { Command } from "../../types.js";

export default {
  category: "social",
  name: "editsnipe",
  description: "Voir le dernier message modifié",
  data: new SlashCommandBuilder().setName("editsnipe").setDescription("Voir le dernier message modifié"),
  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply({ content: "Commande exécutée." });
  },
} as Command;
