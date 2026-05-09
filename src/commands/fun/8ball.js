const { SlashCommandBuilder } = require('discord.js');
import { SlashCommandBuilder, EmbedBuilder } from 'discord.js';

export default {
  data: new SlashCommandBuilder()
    .setName('8ball')
    .setDescription('Pose une question à la boule magique')
    .addStringOption(option => option.setName('question').setDescription('Ta question').setRequired(true)),
  async execute(interaction) {
    const responses = ['Oui', 'Non', 'Peut-être', 'Demande plus tard', 'C\'est certain', 'Pas du tout', 'Sans aucun doute'];
    const response = responses[Math.floor(Math.random() * responses.length)];
    const embed = new EmbedBuilder()
      .setTitle('🔮 Boule Magique 8')
      .addFields(
        { name: 'Question', value: interaction.options.getString('question') },
        { name: 'Réponse', value: response }
      )
      .setColor('Random');
    await interaction.reply({ embeds: [embed] });
  },
};