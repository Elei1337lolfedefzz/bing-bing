const { EmbedBuilder, PermissionFlagsBits } = require('discord.js');
const { hasAdminRole } = require('../utils/checkAdmin');

module.exports = {
    data: {
        name: 'lock',
        description: 'Verrouille un channel'
    },
    async execute(message, args, client) {
        if (!hasAdminRole(message.member)) {
            return message.reply('❌ Vous n\'avez pas le rôle admin requis pour utiliser cette commande!');
        }

        const channel = message.mentions.channels.first() || message.channel;

        try {
            await channel.permissionOverwrites.edit(message.guild.roles.everyone, {
                SendMessages: false,
                AddReactions: false
            });

            const embed = new EmbedBuilder()
                .setTitle('🔒 Channel verrouillé')
                .setDescription(`Le channel ${channel} a été verrouillé avec succès!`)
                .setColor(0xFF0000)
                .setTimestamp();

            message.reply({ embeds: [embed] });
        } catch (error) {
            message.reply('❌ Impossible de verrouiller ce channel!');
            console.error(error);
        }
    }
};

