const { EmbedBuilder } = require('discord.js');

module.exports = {
    data: {
        name: 'choose',
        description: 'Choisit entre plusieurs options'
    },
    async execute(message, args, client) {
        const choices = args.join(' ').split('|').map(c => c.trim()).filter(c => c);
        
        if (choices.length < 2) {
            return message.reply('❌ Veuillez fournir au moins 2 options séparées par `|`!\nExemple: `+choose Pizza | Burger | Sushi`');
        }

        const choice = choices[Math.floor(Math.random() * choices.length)];

        const embed = new EmbedBuilder()
            .setTitle('🎲 Choix aléatoire')
            .addFields(
                { name: '📋 Options', value: choices.map((c, i) => `${i + 1}. ${c}`).join('\n'), inline: false },
                { name: '✅ Choix', value: `**${choice}**`, inline: false }
            )
            .setColor(0x5865F2)
            .setFooter({ text: `Demandé par ${message.author.tag}`, iconURL: message.author.displayAvatarURL() })
            .setTimestamp();

        message.reply({ embeds: [embed] });
    }
};

