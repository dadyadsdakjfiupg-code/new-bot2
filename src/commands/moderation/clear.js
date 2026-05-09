const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { EmbedBuilder } = require('../../utils/embeds');
const { setCooldown, getCooldown } = require('../../utils/cooldowns');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('clear')
    .setDescription('Supprimer des messages')
    .addIntegerOption(option => option.setName('amount').setDescription('Nombre de messages').setRequired(true))
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages),
  async execute(interaction) {
    const cooldown = getCooldown(interaction.user.id, 'clear');
    if (cooldown > Date.now()) {
      const remaining = Math.ceil((cooldown - Date.now()) / 1000);
      return interaction.reply({ embeds: [EmbedBuilder.error(`Cooldown actif ! Réessayez dans ${remaining}s.`)], ephemeral: true });
    }
    setCooldown(interaction.user.id, 'clear', 30000);
    const amount = interaction.options.getInteger('amount');
    if (amount < 1 || amount > 100) {
      return interaction.reply({ embeds: [EmbedBuilder.error('Nombre entre 1 et 100.')], ephemeral: true });
    }
    try {
      const deleted = await interaction.channel.bulkDelete(amount, true);
      const embed = EmbedBuilder.success(`${deleted.size} messages supprimés.`);
      await interaction.reply({ embeds: [embed] });
    } catch (error) {
      console.error(error);
      await interaction.reply({ embeds: [EmbedBuilder.error('Erreur lors de la suppression.')], ephemeral: true });
    }
  },
};