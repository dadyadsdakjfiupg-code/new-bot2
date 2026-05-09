import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";
import { Command } from "../../types.js";

export default {
  category: "other",
  name: "crypto",
  description: "Prix crypto",
  data: new SlashCommandBuilder().setName("crypto").setDescription("Prix crypto")
      .addStringOption((option) => option.setName("symbol").setDescription("Symbole crypto")),
  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply({ content: "Commande exécutée." });
  },
} as Command;
