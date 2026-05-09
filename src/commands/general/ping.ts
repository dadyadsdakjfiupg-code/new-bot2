import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";
import { Command } from "../../types.js";

export default {
  category: "general",
  name: "ping",
  description: "Vérifie la latence du bot",
  data: new SlashCommandBuilder().setName("ping").setDescription("Vérifie la latence du bot"),
  async execute(interaction: ChatInputCommandInteraction) {
    const sent = await interaction.reply({ content: "Pinging...", fetchReply: true });
      const latency = sent.createdTimestamp - interaction.createdTimestamp;
      const apiLatency = interaction.client.ws.ping;
      await interaction.editReply({ content: `Pong ! Latence : ${latency}ms | API : ${apiLatency}ms` });
  },
} as Command;
