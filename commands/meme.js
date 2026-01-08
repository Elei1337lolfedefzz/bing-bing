const { EmbedBuilder } = require('discord.js');

module.exports = {
    data: {
        name: 'meme',
        description: 'Affiche un meme aléatoire'
    },
    async execute(message, args, client) {
        const memes = [
            'https://media.giphy.com/media/3o7aCTPPm4OHfRLSH6/giphy.gif',
            'https://media.giphy.com/media/l0MYC0LajbaPoEADu/giphy.gif',
            'https://media.giphy.com/media/26u4cqiYI30juCOGY/giphy.gif',
            'https://media.giphy.com/media/3o7abldb0xntXAbqic/giphy.gif',
            'https://media.giphy.com/media/l0MYt5jPR6QX5pnqM/giphy.gif',
            'https://media.giphy.com/media/3o7aD2saQqnsGWFf1C/giphy.gif',
            'https://media.giphy.com/media/l0MYGJzJxOYzXz5Kw/giphy.gif',
            'https://media.giphy.com/media/3o7aCT8j7bX9n51IDO/giphy.gif',
            'https://media.giphy.com/media/l0MYC5Faj1zw0YCf6/giphy.gif',
            'https://media.giphy.com/media/3o7abKhOpu0NwenH3O/giphy.gif'
        ];

        const meme = memes[Math.floor(Math.random() * memes.length)];

        const embed = new EmbedBuilder()
            .setTitle('😂 Meme')
            .setImage(meme)
            .setColor(0xFFD700)
            .setFooter({ text: `Demandé par ${message.author.tag}`, iconURL: message.author.displayAvatarURL() })
            .setTimestamp();

        message.reply({ embeds: [embed] });
    }
};

