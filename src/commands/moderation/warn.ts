import { SlashCommandBuilder, ChatInputCommandInteraction, PermissionFlagsBits } from "discord.js";
import { Command } from "../../types.js";

export default {
  category: "moderation",
  name: "warn",
  description: "Avertir un membre",
  data: new SlashCommandBuilder().setName("warn").setDescription("Avertir un membre")
      .addUserOption((option) => option.setName("user").setDescription("Membre à avertir").setRequired(true))
      .addStringOption((option) => option.setName("reason").setDescription("Raison")),
  defaultMemberPermissions: PermissionFlagsBits.ManageGuild,
  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply({ content: "Commande exécutée." });
  },
} as Command;
