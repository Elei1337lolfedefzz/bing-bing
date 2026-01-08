const { EmbedBuilder } = require('discord.js');

module.exports = {
    data: {
        name: 'userinfo',
        description: 'Affiche les informations sur un utilisateur'
    },
    async execute(message, args, client) {
        const target = message.mentions.members.first() || message.member;
        const user = target.user;

        const embed = new EmbedBuilder()
            .setTitle(`ℹ️ Informations sur ${user.tag}`)
            .setThumbnail(user.displayAvatarURL({ dynamic: true }))
            .setColor(target.displayColor || 0x5865F2)
            .addFields(
                { name: '👤 Nom d\'utilisateur', value: user.tag, inline: true },
                { name: '🆔 ID', value: user.id, inline: true },
                { name: '📅 Compte créé le', value: `<t:${Math.floor(user.createdTimestamp / 1000)}:F>`, inline: false },
                { name: '📥 A rejoint le', value: `<t:${Math.floor(target.joinedTimestamp / 1000)}:F>`, inline: false },
                { name: '🎭 Rôles', value: target.roles.cache.map(r => r.toString()).join(' ') || 'Aucun', inline: false }
            )
            .setFooter({ text: `Demandé par ${message.author.tag}`, iconURL: message.author.displayAvatarURL() })
            .setTimestamp();

        message.reply({ embeds: [embed] });
    }
};

