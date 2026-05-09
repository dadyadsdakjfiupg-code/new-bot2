import { SlashCommandBuilder, ChatInputCommandInteraction, PermissionFlagsBits } from "discord.js";
import { Command } from "../../types.js";

export default {
  category: "moderation",
  name: "unmute",
  description: "Retirer le mute",
  data: new SlashCommandBuilder().setName("unmute").setDescription("Retirer le mute")
      .addUserOption((option) => option.setName("user").setDescription("Membre à démute").setRequired(true)),
  defaultMemberPermissions: PermissionFlagsBits.ManageGuild,
  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply({ content: "Commande exécutée." });
  },
} as Command;
