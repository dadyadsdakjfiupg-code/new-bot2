import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";
import { Command } from "../../types.js";

export default {
  category: "general",
  name: "invite",
  description: "Lien d’invitation",
  data: new SlashCommandBuilder().setName("invite").setDescription("Lien d’invitation"),
  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply({ content: process.env.INVITE_URL ?? `https://discord.com/oauth2/authorize?client_id=${process.env.NEW_CLIENT_ID ?? "YOUR_CLIENT_ID"}&scope=bot%20applications.commands&permissions=8` });
  },
} as Command;
