const { EmbedBuilder } = require('discord.js');

module.exports = {
    data: {
        name: 'serverinfo',
        description: 'Affiche les informations sur le serveur'
    },
    async execute(message, args, client) {
        const guild = message.guild;
        const owner = await guild.fetchOwner();

        const embed = new EmbedBuilder()
            .setTitle(`ℹ️ Informations sur ${guild.name}`)
            .setThumbnail(guild.iconURL({ dynamic: true }))
            .setColor(0x5865F2)
            .addFields(
                { name: '👑 Propriétaire', value: owner.user.tag, inline: true },
                { name: '🆔 ID du serveur', value: guild.id, inline: true },
                { name: '📅 Serveur créé le', value: `<t:${Math.floor(guild.createdTimestamp / 1000)}:F>`, inline: false },
                { name: '👥 Membres', value: `${guild.memberCount}`, inline: true },
                { name: '💬 Canaux', value: `${guild.channels.cache.size}`, inline: true },
                { name: '😀 Emojis', value: `${guild.emojis.cache.size}`, inline: true },
                { name: '🎭 Rôles', value: `${guild.roles.cache.size}`, inline: true },
                { name: '✅ Niveau de vérification', value: guild.verificationLevel.toString(), inline: true },
                { name: '🌍 Région', value: guild.preferredLocale || 'Non défini', inline: true }
            )
            .setFooter({ text: `Demandé par ${message.author.tag}`, iconURL: message.author.displayAvatarURL() })
            .setTimestamp();

        message.reply({ embeds: [embed] });
    }
};

