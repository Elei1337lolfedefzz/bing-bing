const { EmbedBuilder } = require('discord.js');

module.exports = {
    data: {
        name: 'kiss',
        description: 'Fait un bisou à quelqu\'un'
    },
    async execute(message, args, client) {
        const target = message.mentions.users.first();
        
        if (!target) {
            return message.reply('❌ Veuillez mentionner quelqu\'un!');
        }

        if (target.id === message.author.id) {
            return message.reply('💋 Vous vous faites un bisou à vous-même!');
        }

        const kisses = [
            'https://media.tenor.com/G3va31oEEnIkMAAAAC/anime-kiss.gif',
            'https://media.tenor.com/bm2O3nXTcKJeUAAAAC/anime-kiss.gif',
            'https://media.tenor.com/zkppEMFvRX5FSAAAAC/anime-kiss.gif',
            'https://media.tenor.com/0QJ8L-KV3yEAAAAC/anime-kiss.gif',
            'https://media.tenor.com/G3va31oEEnIkMAAAAC/kiss-anime.gif',
            'https://media.tenor.com/bm2O3nXTcKJeUAAAAC/kiss-anime.gif',
            'https://media.tenor.com/zkppEMFvRX5FSAAAAC/kiss-anime.gif',
            'https://media.tenor.com/0QJ8L-KV3yEAAAAC/kiss-anime.gif',
            'https://media.tenor.com/G3va31oEEnIkMAAAAC/anime-kiss-love.gif',
            'https://media.tenor.com/bm2O3nXTcKJeUAAAAC/anime-kiss-love.gif'
        ];

        const kissGif = kisses[Math.floor(Math.random() * kisses.length)];

        const embed = new EmbedBuilder()
            .setTitle('💋 Bisou!')
            .setDescription(`${message.author} fait un bisou à ${target}!`)
            .setColor(0xFF1493)
            .setImage(kissGif)
            .setTimestamp();

        message.reply({ embeds: [embed] });
    }
};
