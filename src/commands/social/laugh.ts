import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";
import { Command } from "../../types.js";

export default {
  category: "social",
  name: "laugh",
  description: "Réaction drôle",
  data: new SlashCommandBuilder().setName("laugh").setDescription("Réaction drôle"),
  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply({ content: "Commande exécutée." });
  },
} as Command;
