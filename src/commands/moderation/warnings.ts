import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";
import { Command } from "../../types.js";

export default {
  category: "moderation",
  name: "warnings",
  description: "Voir les warns",
  data: new SlashCommandBuilder().setName("warnings").setDescription("Voir les warns")
      .addUserOption((option) => option.setName("user").setDescription("Membre ciblé")),
  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply({ content: "Commande exécutée." });
  },
} as Command;
