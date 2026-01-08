const { EmbedBuilder } = require('discord.js');

module.exports = {
    data: {
        name: 'flip',
        description: 'Lance une pièce'
    },
    async execute(message, args, client) {
        const result = Math.random() < 0.5 ? 'Pile' : 'Face';
        const emoji = result === 'Pile' ? '🪙' : '🪙';

        const embed = new EmbedBuilder()
            .setTitle('🪙 Lancer de pièce')
            .setDescription(`**Résultat: ${result}**`)
            .setColor(0xFFD700)
            .setFooter({ text: `Lancé par ${message.author.tag}`, iconURL: message.author.displayAvatarURL() })
            .setTimestamp();

        message.reply({ embeds: [embed] });
    }
};

