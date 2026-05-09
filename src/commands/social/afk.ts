import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";
import { Command } from "../../types.js";

export default {
  category: "social",
  name: "afk",
  description: "Mode AFK",
  data: new SlashCommandBuilder().setName("afk").setDescription("Mode AFK")
      .addStringOption((option) => option.setName("reason").setDescription("Raison")),
  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply({ content: "Commande exécutée." });
  },
} as Command;
