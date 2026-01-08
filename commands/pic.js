const { EmbedBuilder } = require('discord.js');

module.exports = {
    data: {
        name: 'pic',
        description: 'Affiche l\'avatar d\'un utilisateur'
    },
    async execute(message, args, client) {
        const target = message.mentions.users.first() || message.author;

        const embed = new EmbedBuilder()
            .setTitle(`🖼️ Photo de profil de ${target.tag}`)
            .setImage(target.displayAvatarURL({ dynamic: true, size: 512 }))
            .setColor(0x5865F2)
            .setFooter({ text: `Demandé par ${message.author.tag}`, iconURL: message.author.displayAvatarURL() })
            .setTimestamp();

        message.reply({ embeds: [embed] });
    }
};

