const { EmbedBuilder } = require('discord.js');

module.exports = {
    data: {
        name: '8ball',
        description: 'Pose une question à la boule magique'
    },
    async execute(message, args, client) {
        const question = args.join(' ');
        
        if (!question) {
            return message.reply('❌ Veuillez poser une question!\nExemple: `+8ball Est-ce que je vais réussir?`');
        }

        const responses = [
            '🎱 C\'est certain',
            '🎱 Sans aucun doute',
            '🎱 Oui, définitivement',
            '🎱 Vous pouvez compter dessus',
            '🎱 Comme je le vois, oui',
            '🎱 Très probablement',
            '🎱 Oui',
            '🎱 Les signes indiquent que oui',
            '🎱 Réponse floue, réessayez',
            '🎱 Demandez plus tard',
            '🎱 Mieux vaut ne pas vous le dire maintenant',
            '🎱 Impossible de prédire maintenant',
            '🎱 Concentrez-vous et redemandez',
            '🎱 Ne comptez pas dessus',
            '🎱 Ma réponse est non',
            '🎱 Mes sources disent non',
            '🎱 Très douteux',
            '🎱 Non'
        ];

        const response = responses[Math.floor(Math.random() * responses.length)];

        const embed = new EmbedBuilder()
            .setTitle('🎱 Boule magique')
            .addFields(
                { name: '❓ Question', value: question, inline: false },
                { name: '💫 Réponse', value: response, inline: false }
            )
            .setColor(0x5865F2)
            .setFooter({ text: `Demandé par ${message.author.tag}`, iconURL: message.author.displayAvatarURL() })
            .setTimestamp();

        message.reply({ embeds: [embed] });
    }
};

