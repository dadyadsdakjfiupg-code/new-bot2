const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { EmbedBuilder } = require('../../utils/embeds');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('setup')
    .setDescription('Configure le serveur')
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),
  async execute(interaction) {
    // Exemple basique de setup
    const embed = EmbedBuilder.success('Configuration du serveur terminée !\n*(Logique de setup à développer)*');
    await interaction.reply({ embeds: [embed] });
  },
};