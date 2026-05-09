import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";
import { Command } from "../../types.js";

export default {
  category: "misc",
  name: "remind",
  description: "Créer un rappel",
  data: new SlashCommandBuilder().setName("remind").setDescription("Créer un rappel")
      .addStringOption((option) => option.setName("message").setDescription("Message du rappel").setRequired(true))
      .addStringOption((option) => option.setName("time").setDescription("Quand").setRequired(true)),
  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply({ content: "Commande exécutée." });
  },
} as Command;
