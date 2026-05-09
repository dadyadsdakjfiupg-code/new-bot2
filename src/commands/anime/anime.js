const { SlashCommandBuilder } = require('discord.js');
const { EmbedBuilder } = require('../../utils/embeds');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('anime')
    .setDescription('Recherche un anime')
    .addStringOption(option => option.setName('name').setDescription('Nom de l\'anime').setRequired(true)),
  async execute(interaction) {
    const name = interaction.options.getString('name');
    // Note: Nécessite une API comme MyAnimeList ou AniList
    const embed = EmbedBuilder.info(`Recherche d'anime : ${name}\n*(API à intégrer)*`);
    await interaction.reply({ embeds: [embed] });
  },
};