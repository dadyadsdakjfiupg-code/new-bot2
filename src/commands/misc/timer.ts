import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";
import { Command } from "../../types.js";

export default {
  category: "misc",
  name: "timer",
  description: "Lancer un chrono",
  data: new SlashCommandBuilder().setName("timer").setDescription("Lancer un chrono")
      .addStringOption((option) => option.setName("duration").setDescription("Durée").setRequired(true)),
  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply({ content: "Commande exécutée." });
  },
} as Command;
