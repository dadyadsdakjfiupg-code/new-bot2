const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { EmbedBuilder } = require('../../utils/embeds');
const { setCooldown, getCooldown } = require('../../utils/cooldowns');
const { log } = require('../../utils/logger');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('kick')
    .setDescription('Expulser un membre')
    .addUserOption(option => option.setName('user').setDescription('Membre à expulser').setRequired(true))
    .addStringOption(option => option.setName('reason').setDescription('Raison').setRequired(false))
    .setDefaultMemberPermissions(PermissionFlagsBits.KickMembers),
  async execute(interaction) {
    const cooldown = getCooldown(interaction.user.id, 'kick');
    if (cooldown > Date.now()) {
      const remaining = Math.ceil((cooldown - Date.now()) / 1000);
      return interaction.reply({ embeds: [EmbedBuilder.error(`Cooldown actif ! Réessayez dans ${remaining}s.`)], ephemeral: true });
    }
    setCooldown(interaction.user.id, 'kick', 30000);
    const user = interaction.options.getUser('user');
    const reason = interaction.options.getString('reason') || 'Aucune raison fournie';
    const member = interaction.guild.members.cache.get(user.id);
    if (!member || !member.kickable) {
      return interaction.reply({ embeds: [EmbedBuilder.error('Impossible d\'expulser ce membre.')], ephemeral: true });
    }
    try {
      await member.kick(reason);
      const embed = EmbedBuilder.success(`${user.tag} a été expulsé pour : ${reason}`);
      await interaction.reply({ embeds: [embed] });
      log(`${interaction.user.tag} a expulsé ${user.tag} pour ${reason}`);
    } catch (error) {
      console.error(error);
      await interaction.reply({ embeds: [EmbedBuilder.error('Erreur lors de l\'expulsion.')], ephemeral: true });
    }
  },
};