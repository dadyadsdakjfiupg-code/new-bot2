import { SlashCommandBuilder, ChatInputCommandInteraction, PermissionFlagsBits } from "discord.js";
import { Command } from "../../types.js";

export default {
  category: "moderation",
  name: "nuke",
  description: "Reset un salon",
  data: new SlashCommandBuilder().setName("nuke").setDescription("Reset un salon"),
  defaultMemberPermissions: PermissionFlagsBits.ManageGuild,
  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply({ content: "Commande exécutée." });
  },
} as Command;
