const { SlashCommandBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('support')
    .setDescription('Serveur support'),
  async execute(interaction) {
    await interaction.reply({ content: 'Serveur support : [Lien à définir]', ephemeral: true });
  },
};