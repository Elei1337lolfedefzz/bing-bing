const { PermissionFlagsBits, EmbedBuilder } = require('discord.js');

module.exports = {
    data: {
        name: 'close',
        description: 'Ferme un ticket'
    },
    async execute(message, args, client) {
        if (!message.channel.name.startsWith('ticket-')) {
            return message.reply('❌ Ce channel n\'est pas un ticket!');
        }

        if (!message.member.permissions.has(PermissionFlagsBits.ManageChannels) && 
            !message.channel.name.includes(message.author.username)) {
            return message.reply('❌ Vous ne pouvez fermer que vos propres tickets!');
        }

        try {
            const closeEmbed = new EmbedBuilder()
                .setTitle('🔒 Ticket fermé')
                .setDescription(`Ce ticket a été fermé par ${message.author.tag}`)
                .setColor(0xFF0000)
                .setTimestamp();

            await message.channel.send({ embeds: [closeEmbed] });
            
            setTimeout(async () => {
                await message.channel.delete().catch(() => {});
            }, 5000);

            message.reply('✅ Le ticket sera supprimé dans 5 secondes...');
        } catch (error) {
            message.reply('❌ Erreur lors de la fermeture du ticket!');
            console.error(error);
        }
    }
};

