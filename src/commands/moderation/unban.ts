import { SlashCommandBuilder, ChatInputCommandInteraction, PermissionFlagsBits } from "discord.js";
import { Command } from "../../types.js";

export default {
  category: "moderation",
  name: "unban",
  description: "Débannir un membre",
  data: new SlashCommandBuilder().setName("unban").setDescription("Débannir un membre")
      .addStringOption((option) => option.setName("user_id").setDescription("ID du membre").setRequired(true)),
  defaultMemberPermissions: PermissionFlagsBits.ManageGuild,
  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply({ content: "Commande exécutée." });
  },
} as Command;
