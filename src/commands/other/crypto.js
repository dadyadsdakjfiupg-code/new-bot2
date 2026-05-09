const { SlashCommandBuilder } = require('discord.js');
const { EmbedBuilder } = require('../../utils/embeds');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('crypto')
    .setDescription('Prix des cryptomonnaies')
    .addStringOption(option => option.setName('coin').setDescription('Nom de la crypto (ex: bitcoin)').setRequired(true)),
  async execute(interaction) {
    const coin = interaction.options.getString('coin');
    // Note: Nécessite une API comme CoinGecko
    const embed = EmbedBuilder.info(`Prix de ${coin} : *(API à intégrer)*`);
    await interaction.reply({ embeds: [embed] });
  },
};