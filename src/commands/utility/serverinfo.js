const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('serverinfo')
    .setDescription('Infos du serveur'),
  async execute(interaction) {
    if (!interaction.guild) {
      return interaction.reply({ content: 'Commande utilisable uniquement en serveur.', ephemeral: true });
    }
    const embed = new EmbedBuilder()
      .setTitle(`Infos de ${interaction.guild.name}`)
      .setThumbnail(interaction.guild.iconURL())
      .addFields(
        { name: 'ID', value: interaction.guild.id, inline: true },
        { name: 'Propriétaire', value: `<@${interaction.guild.ownerId}>`, inline: true },
        { name: 'Membres', value: interaction.guild.memberCount.toString(), inline: true },
        { name: 'Créé le', value: interaction.guild.createdAt.toLocaleDateString(), inline: true },
        { name: 'Salons', value: interaction.guild.channels.cache.size.toString(), inline: true },
        { name: 'Rôles', value: interaction.guild.roles.cache.size.toString(), inline: true }
      )
      .setColor('Blue');
    await interaction.reply({ embeds: [embed], ephemeral: true });
  },
};