const { EmbedBuilder, PermissionFlagsBits } = require('discord.js');
const { hasAdminRole } = require('../utils/checkAdmin');

module.exports = {
    data: {
        name: 'mute',
        description: 'Rend muet un membre'
    },
    async execute(message, args, client) {
        if (!hasAdminRole(message.member)) {
            return message.reply('❌ Vous n\'avez pas le rôle admin requis pour utiliser cette commande!');
        }

        const target = message.mentions.members.first();
        if (!target) {
            return message.reply('❌ Veuillez mentionner le membre à rendre muet!');
        }

        if (target.id === message.author.id) {
            return message.reply('❌ Vous ne pouvez pas vous rendre muet vous-même!');
        }

        if (target.roles.highest.position >= message.member.roles.highest.position && message.author.id !== message.guild.ownerId) {
            return message.reply('❌ Vous ne pouvez pas rendre muet quelqu\'un avec un rôle supérieur ou égal au vôtre!');
        }

        const time = args[1] ? parseInt(args[1]) * 60 * 1000 : 10 * 60 * 1000;
        const reason = args.slice(2).join(' ') || 'Aucune raison spécifiée';

        try {
            const dmEmbed = new EmbedBuilder()
                .setTitle('🔇 Vous avez été rendu muet')
                .setDescription(`Vous avez été rendu muet sur le serveur **${message.guild.name}**`)
                .setColor(0xFF8800)
                .addFields(
                    { name: '⏱️ Durée', value: `${time / 60000} minute(s)`, inline: true },
                    { name: '👮 Modérateur', value: `${message.author.tag}`, inline: true },
                    { name: '📝 Raison', value: reason, inline: false }
                )
                .setTimestamp();

            await target.send({ embeds: [dmEmbed] }).catch(() => {});

            await target.timeout(time, reason);
            
            const embed = new EmbedBuilder()
                .setTitle('🔇 Membre rendu muet')
                .setColor(0xFF8800)
                .addFields(
                    { name: '👤 Membre', value: `${target.user.tag}`, inline: true },
                    { name: '👮 Modérateur', value: `${message.author.tag}`, inline: true },
                    { name: '⏱️ Durée', value: `${time / 60000} minute(s)`, inline: true },
                    { name: '📝 Raison', value: reason, inline: false }
                )
                .setTimestamp();

            message.reply({ embeds: [embed] });
        } catch (error) {
            message.reply('❌ Impossible de rendre muet ce membre!');
            console.error(error);
        }
    }
};

