const { EmbedBuilder, PermissionFlagsBits } = require('discord.js');
const { hasAdminRole } = require('../utils/checkAdmin');

module.exports = {
    data: {
        name: 'ban',
        description: 'Bannit un membre du serveur'
    },
    async execute(message, args, client) {
        if (!hasAdminRole(message.member)) {
            return message.reply('❌ Vous n\'avez pas le rôle admin requis pour utiliser cette commande!');
        }

        const target = message.mentions.members.first();
        if (!target) {
            return message.reply('❌ Veuillez mentionner le membre à bannir!');
        }

        if (target.id === message.author.id) {
            return message.reply('❌ Vous ne pouvez pas vous bannir vous-même!');
        }

        if (target.roles.highest.position >= message.member.roles.highest.position && message.author.id !== message.guild.ownerId) {
            return message.reply('❌ Vous ne pouvez pas bannir quelqu\'un avec un rôle supérieur ou égal au vôtre!');
        }

        const reason = args.slice(1).join(' ') || 'Aucune raison spécifiée';

        try {
            const dmEmbed = new EmbedBuilder()
                .setTitle('🔨 Vous avez été banni')
                .setDescription(`Vous avez été banni du serveur **${message.guild.name}**`)
                .setColor(0xFF0000)
                .addFields(
                    { name: '👮 Modérateur', value: `${message.author.tag}`, inline: true },
                    { name: '📝 Raison', value: reason, inline: false }
                )
                .setTimestamp();

            await target.send({ embeds: [dmEmbed] }).catch(() => {});

            await target.ban({ reason: reason });
            
            const embed = new EmbedBuilder()
                .setTitle('🔨 Membre banni')
                .setColor(0xFF0000)
                .addFields(
                    { name: '👤 Membre', value: `${target.user.tag}`, inline: true },
                    { name: '👮 Modérateur', value: `${message.author.tag}`, inline: true },
                    { name: '📝 Raison', value: reason, inline: false }
                )
                .setTimestamp();

            message.reply({ embeds: [embed] });
        } catch (error) {
            message.reply('❌ Impossible de bannir ce membre!');
            console.error(error);
        }
    }
};

