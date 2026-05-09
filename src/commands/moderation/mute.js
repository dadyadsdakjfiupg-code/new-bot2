const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { EmbedBuilder } = require('../../utils/embeds');
const { setCooldown, getCooldown } = require('../../utils/cooldowns');
const { log } = require('../../utils/logger');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('mute')
    .setDescription('Rendre muet un membre')
    .addUserOption(option => option.setName('user').setDescription('Membre à muter').setRequired(true))
    .addIntegerOption(option => option.setName('duration').setDescription('Durée en minutes').setRequired(true))
    .addStringOption(option => option.setName('reason').setDescription('Raison').setRequired(false))
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers),
  async execute(interaction) {
    const cooldown = getCooldown(interaction.user.id, 'mute');
    if (cooldown > Date.now()) {
      const remaining = Math.ceil((cooldown - Date.now()) / 1000);
      return interaction.reply({ embeds: [EmbedBuilder.error(`Cooldown actif ! Réessayez dans ${remaining}s.`)], ephemeral: true });
    }
    setCooldown(interaction.user.id, 'mute', 30000);
    const user = interaction.options.getUser('user');
    const duration = interaction.options.getInteger('duration');
    const reason = interaction.options.getString('reason') || 'Aucune raison fournie';
    const member = interaction.guild.members.cache.get(user.id);
    if (!member || !member.moderatable) {
      return interaction.reply({ embeds: [EmbedBuilder.error('Impossible de muter ce membre.')], ephemeral: true });
    }
    try {
      await member.timeout(duration * 60 * 1000, reason);
      const embed = EmbedBuilder.success(`${user.tag} a été muté pour ${duration} minutes. Raison : ${reason}`);
      await interaction.reply({ embeds: [embed] });
      log(`${interaction.user.tag} a muté ${user.tag} pour ${duration} minutes`);
    } catch (error) {
      console.error(error);
      await interaction.reply({ embeds: [EmbedBuilder.error('Erreur lors du mute.')], ephemeral: true });
    }
  },
};