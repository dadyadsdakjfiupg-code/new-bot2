import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";
import { Command } from "../../types.js";

export default {
  category: "social",
  name: "confess",
  description: "Confession anonyme",
  data: new SlashCommandBuilder().setName("confess").setDescription("Confession anonyme")
      .addStringOption((option) => option.setName("message").setDescription("Confession").setRequired(true)),
  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply({ content: "Commande exécutée." });
  },
} as Command;
