import { EmbedBuilder } from 'discord.js';

export default {
  name: 'interactionCreate',
  async execute(interaction, client) {
    if (!interaction.isChatInputCommand()) return;

    console.log(`Interaction reçue : ${interaction.commandName} par ${interaction.user.tag}`);

    const command = client.commands.get(interaction.commandName);
    if (!command) {
      console.warn(`Commande non trouvée : ${interaction.commandName}`);
      if (!interaction.replied && !interaction.deferred) {
        await interaction.reply({ content: '❌ Commande introuvable ou non chargée.', ephemeral: true });
      }
      return;
    }

    try {
      await command.execute(interaction);
    } catch (error) {
      console.error('Erreur exécution commande :', error);
      const embed = new EmbedBuilder()
        .setColor('Red')
        .setDescription("❌ Erreur lors de l'exécution de la commande.");
      if (interaction.replied || interaction.deferred) {
        await interaction.followUp({ embeds: [embed], ephemeral: true });
      } else {
        await interaction.reply({ embeds: [embed], ephemeral: true });
      }
    }
  },
};