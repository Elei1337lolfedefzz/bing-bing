const { EmbedBuilder, PermissionFlagsBits } = require('discord.js');
const { hasAdminRole } = require('../utils/checkAdmin');

module.exports = {
    data: {
        name: 'unlock',
        description: 'Déverrouille un channel'
    },
    async execute(message, args, client) {
        if (!hasAdminRole(message.member)) {
            return message.reply('❌ Vous n\'avez pas le rôle admin requis pour utiliser cette commande!');
        }

        const channel = message.mentions.channels.first() || message.channel;

        try {
            await channel.permissionOverwrites.edit(message.guild.roles.everyone, {
                SendMessages: null,
                AddReactions: null
            });

            const embed = new EmbedBuilder()
                .setTitle('🔓 Channel déverrouillé')
                .setDescription(`Le channel ${channel} a été déverrouillé avec succès!`)
                .setColor(0x00FF00)
                .setTimestamp();

            message.reply({ embeds: [embed] });
        } catch (error) {
            message.reply('❌ Impossible de déverrouiller ce channel!');
            console.error(error);
        }
    }
};

