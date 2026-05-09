import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";
import { Command } from "../../types.js";

export default {
  category: "social",
  name: "marry",
  description: "Marier un membre",
  data: new SlashCommandBuilder().setName("marry").setDescription("Marier un membre")
      .addUserOption((option) => option.setName("user").setDescription("Membre à marier").setRequired(true)),
  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply({ content: "Commande exécutée." });
  },
} as Command;
