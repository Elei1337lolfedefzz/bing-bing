const { EmbedBuilder } = require('discord.js');

module.exports = {
    data: {
        name: 'banner',
        description: 'Affiche la bannière d\'un utilisateur'
    },
    async execute(message, args, client) {
        const target = message.mentions.users.first() || message.author;

        try {
            const user = await client.users.fetch(target.id, { force: true });
            const bannerURL = user.bannerURL({ dynamic: true, size: 512 });

            if (!bannerURL) {
                return message.reply(`❌ ${target.tag} n'a pas de bannière!`);
            }

            const embed = new EmbedBuilder()
                .setTitle(`🎨 Bannière de ${target.tag}`)
                .setImage(bannerURL)
                .setColor(0x5865F2)
                .setFooter({ text: `Demandé par ${message.author.tag}`, iconURL: message.author.displayAvatarURL() })
                .setTimestamp();

            message.reply({ embeds: [embed] });
        } catch (error) {
            message.reply('❌ Erreur lors de la récupération de la bannière!');
            console.error(error);
        }
    }
};

