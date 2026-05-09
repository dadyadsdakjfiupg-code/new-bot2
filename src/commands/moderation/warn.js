const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { EmbedBuilder } = require('../../utils/embeds');
const { setCooldown, getCooldown } = require('../../utils/cooldowns');
const { log } = require('../../utils/logger');
const User = require('../../models/user');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('warn')
    .setDescription('Avertir un membre')
    .addUserOption(option => option.setName('user').setDescription('Membre à avertir').setRequired(true))
    .addStringOption(option => option.setName('reason').setDescription('Raison').setRequired(false))
    .setDefaultMemberPermissions(PermissionFlagsBits.KickMembers),
  async execute(interaction) {
    const cooldown = getCooldown(interaction.user.id, 'warn');
    if (cooldown > Date.now()) {
      const remaining = Math.ceil((cooldown - Date.now()) / 1000);
      return interaction.reply({ embeds: [EmbedBuilder.error(`Cooldown actif ! Réessayez dans ${remaining}s.`)], ephemeral: true });
    }
    setCooldown(interaction.user.id, 'warn', 30000);
    const user = interaction.options.getUser('user');
    const reason = interaction.options.getString('reason') || 'Aucune raison fournie';
    let userData = await User.findOne({ userId: user.id });
    if (!userData) {
      userData = new User({ userId: user.id });
    }
    userData.warns.push({ reason, date: new Date(), by: interaction.user.id });
    await userData.save();
    const embed = EmbedBuilder.success(`${user.tag} a été averti. Raison : ${reason}`);
    await interaction.reply({ embeds: [embed] });
    log(`${interaction.user.tag} a averti ${user.tag} pour ${reason}`);
  },
};