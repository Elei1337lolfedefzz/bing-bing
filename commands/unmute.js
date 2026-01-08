const { EmbedBuilder, PermissionFlagsBits } = require('discord.js');
const { hasAdminRole } = require('../utils/checkAdmin');

module.exports = {
    data: {
        name: 'unmute',
        description: 'Retire le mute d\'un membre'
    },
    async execute(message, args, client) {
        if (!hasAdminRole(message.member)) {
            return message.reply('❌ Vous n\'avez pas le rôle admin requis pour utiliser cette commande!');
        }

        const target = message.mentions.members.first();
        if (!target) {
            return message.reply('❌ Veuillez mentionner le membre à démuter!');
        }

        try {
            const dmEmbed = new EmbedBuilder()
                .setTitle('🔊 Votre mute a été retiré')
                .setDescription(`Votre mute a été retiré sur le serveur **${message.guild.name}**`)
                .setColor(0x00FF00)
                .addFields(
                    { name: '👮 Modérateur', value: `${message.author.tag}`, inline: true }
                )
                .setTimestamp();

            await target.send({ embeds: [dmEmbed] }).catch(() => {});

            await target.timeout(null);
            
            const embed = new EmbedBuilder()
                .setTitle('🔊 Mute retiré')
                .setColor(0x00FF00)
                .addFields(
                    { name: '👤 Membre', value: `${target.user.tag}`, inline: true },
                    { name: '👮 Modérateur', value: `${message.author.tag}`, inline: true }
                )
                .setTimestamp();

            message.reply({ embeds: [embed] });
        } catch (error) {
            message.reply('❌ Impossible de démuter ce membre!');
            console.error(error);
        }
    }
};

