const { SlashCommandBuilder } = require('discord.js');
const { EmbedBuilder } = require('../../utils/embeds');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('play')
    .setDescription('Joue de la musique')
    .addStringOption(option => option.setName('song').setDescription('Nom ou URL de la chanson').setRequired(true)),
  async execute(interaction) {
    // Note: Implémentation basique, nécessite un système de musique complet (ex: discord-player)
    const song = interaction.options.getString('song');
    const embed = EmbedBuilder.info(`Joue : ${song}\n*(Système de musique à implémenter)*`);
    await interaction.reply({ embeds: [embed] });
  },
};