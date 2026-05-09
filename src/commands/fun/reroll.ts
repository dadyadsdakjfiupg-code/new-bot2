import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";
import { Command } from "../../types.js";

export default {
  category: "fun",
  name: "reroll",
  description: "Reroll giveaway",
  data: new SlashCommandBuilder().setName("reroll").setDescription("Reroll giveaway"),
  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply({ content: "Commande exécutée." });
  },
} as Command;
