const { EmbedBuilder } = require('discord.js');

module.exports = {
    data: {
        name: 'hug',
        description: 'Fait un câlin à quelqu\'un'
    },
    async execute(message, args, client) {
        const target = message.mentions.users.first();
        
        if (!target) {
            return message.reply('❌ Veuillez mentionner quelqu\'un à câliner!');
        }

        if (target.id === message.author.id) {
            return message.reply('🤗 Vous vous faites un câlin à vous-même!');
        }

        const hugs = [
            'https://media.tenor.com/3M4NpbLCTxBqUAAAAC/anime-hug.gif',
            'https://media.tenor.com/llmZp6fCVb4juAAAAC/anime-hug.gif',
            'https://media.tenor.com/ZBQhoZC0nqknSviPqTAAAAC/anime-hug.gif',
            'https://media.tenor.com/wnsgren9NtT3WAAAAC/anime-hug.gif',
            'https://media.tenor.com/od5H3PmEG5EVqAAAAC/anime-hug.gif',
            'https://media.tenor.com/IRUb7GTCaPU8EAAAAC/anime-hug.gif',
            'https://media.tenor.com/gl8ymnpv4SqhaAAAAC/anime-hug.gif',
            'https://media.tenor.com/3M4NpbLCTxBqUAAAAC/hug-anime.gif',
            'https://media.tenor.com/llmZp6fCVb4juAAAAC/hug-anime.gif',
            'https://media.tenor.com/ZBQhoZC0nqknSviPqTAAAAC/hug-anime.gif'
        ];

        const hugGif = hugs[Math.floor(Math.random() * hugs.length)];

        const embed = new EmbedBuilder()
            .setTitle('🤗 Câlin!')
            .setDescription(`${message.author} fait un câlin à ${target}!`)
            .setColor(0xFF69B4)
            .setImage(hugGif)
            .setTimestamp();

        message.reply({ embeds: [embed] });
    }
};
