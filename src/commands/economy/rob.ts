import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";
import { Command } from "../../types.js";

export default {
  category: "economy",
  name: "rob",
  description: "Voler quelqu’un",
  data: new SlashCommandBuilder().setName("rob").setDescription("Voler quelqu’un")
      .addUserOption((option) => option.setName("user").setDescription("Membre à voler").setRequired(true)),
  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply({ content: "Commande exécutée." });
  },
} as Command;
