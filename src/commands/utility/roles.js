const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('roles')
    .setDescription('Liste des rôles'),
  async execute(interaction) {
    if (!interaction.guild) {
      return interaction.reply({ content: 'Commande utilisable uniquement en serveur.', ephemeral: true });
    }
    const roles = interaction.guild.roles.cache.sort((a, b) => b.position - a.position).map(r => r.name).join(', ');
    const embed = new EmbedBuilder()
      .setTitle('Liste des rôles')
      .setDescription(roles)
      .setColor('Blue');
    await interaction.reply({ embeds: [embed], ephemeral: true });
  },
};