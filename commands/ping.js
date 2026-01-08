const { EmbedBuilder } = require('discord.js');

module.exports = {
    data: {
        name: 'ping',
        description: 'Affiche la latence du bot'
    },
    async execute(message, args, client) {
        const sent = await message.reply('🏓 Calcul en cours...');
        const timeDiff = sent.createdTimestamp - message.createdTimestamp;
        
        const embed = new EmbedBuilder()
            .setTitle('🏓 Pong!')
            .setColor(0x00FF00)
            .addFields(
                { name: '⏱️ Latence du bot', value: `${timeDiff}ms`, inline: true },
                { name: '💓 Latence de l\'API', value: `${Math.round(client.ws.ping)}ms`, inline: true }
            )
            .setTimestamp();

        sent.edit({ embeds: [embed] });
    }
};

