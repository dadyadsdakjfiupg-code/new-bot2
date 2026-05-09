import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";
import { Command } from "../../types.js";

export default {
  category: "social",
  name: "ship",
  description: "Compatibilité amour",
  data: new SlashCommandBuilder().setName("ship").setDescription("Compatibilité amour")
      .addUserOption((option) => option.setName("user1").setDescription("Premier membre").setRequired(true))
      .addUserOption((option) => option.setName("user2").setDescription("Deuxième membre")),
  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply({ content: "Commande exécutée." });
  },
} as Command;
