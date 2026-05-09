import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";
import { Command } from "../../types.js";

export default {
  category: "fun",
  name: "slots",
  description: "Machine à sous",
  data: new SlashCommandBuilder().setName("slots").setDescription("Machine à sous")
      .addIntegerOption((option) => option.setName("amount").setDescription("Montant")),
  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply({ content: "Commande exécutée." });
  },
} as Command;
