import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";
import { Command } from "../../types.js";

export default {
  category: "fun",
  name: "rps",
  description: "Pierre feuille ciseaux",
  data: new SlashCommandBuilder().setName("rps").setDescription("Pierre feuille ciseaux")
      .addStringOption((option) => option.setName("choice").setDescription("Pierre feuille ou ciseaux")
        .addChoices({ name: "rock", value: "rock" })
        .addChoices({ name: "paper", value: "paper" })
        .addChoices({ name: "scissors", value: "scissors" })),
  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply({ content: "Commande exécutée." });
  },
} as Command;
