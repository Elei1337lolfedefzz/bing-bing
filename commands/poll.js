const { EmbedBuilder } = require('discord.js');

module.exports = {
    data: {
        name: 'poll',
        description: 'Crée un sondage'
    },
    async execute(message, args, client) {
        const question = args.join(' ');
        
        if (!question) {
            return message.reply('❌ Veuillez spécifier une question pour le sondage!\nExemple: `+poll Quelle est votre couleur préférée?`');
        }

        const embed = new EmbedBuilder()
            .setTitle('📊 Sondage')
            .setDescription(question)
            .setColor(0x5865F2)
            .setFooter({ text: `Sondage créé par ${message.author.tag}`, iconURL: message.author.displayAvatarURL() })
            .setTimestamp();

        const pollMessage = await message.channel.send({ embeds: [embed] });
        await pollMessage.react('✅');
        await pollMessage.react('❌');
        
        message.delete().catch(() => {});
    }
};

