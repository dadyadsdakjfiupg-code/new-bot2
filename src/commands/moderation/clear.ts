import { SlashCommandBuilder, ChatInputCommandInteraction, PermissionFlagsBits } from "discord.js";
import { Command } from "../../types.js";

export default {
  category: "moderation",
  name: "clear",
  description: "Supprimer des messages",
  data: new SlashCommandBuilder().setName("clear").setDescription("Supprimer des messages")
      .addIntegerOption((option) => option.setName("amount").setDescription("Nombre de messages").setRequired(true)),
  defaultMemberPermissions: PermissionFlagsBits.ManageGuild,
  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply({ content: "Commande exécutée." });
  },
} as Command;
