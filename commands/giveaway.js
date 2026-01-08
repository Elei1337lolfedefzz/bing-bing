const { EmbedBuilder, PermissionFlagsBits } = require('discord.js');
const { hasAdminRole } = require('../utils/checkAdmin');

module.exports = {
    data: {
        name: 'giveaway',
        description: 'Crée un giveaway'
    },
    async execute(message, args, client) {
        if (!hasAdminRole(message.member)) {
            return message.reply('❌ Vous n\'avez pas le rôle admin requis pour utiliser cette commande!');
        }

        const duration = args[0];
        const prize = args.slice(1).join(' ');

        if (!duration || !prize) {
            return message.reply('❌ Utilisation: `+giveaway <durée> <prix>`\nExemple: `+giveaway 1h Un Nitro Discord`');
        }

        let durationMs = 0;
        const durationMatch = duration.match(/(\d+)([smhd])/);
        
        if (!durationMatch) {
            return message.reply('❌ Format de durée invalide! Utilisez: 10s, 5m, 1h, 1d');
        }

        const amount = parseInt(durationMatch[1]);
        const unit = durationMatch[2];

        switch (unit) {
            case 's':
                durationMs = amount * 1000;
                break;
            case 'm':
                durationMs = amount * 60 * 1000;
                break;
            case 'h':
                durationMs = amount * 60 * 60 * 1000;
                break;
            case 'd':
                durationMs = amount * 24 * 60 * 60 * 1000;
                break;
        }

        const endTime = Date.now() + durationMs;
        const endTimestamp = Math.floor(endTime / 1000);

        const embed = new EmbedBuilder()
            .setTitle('🎉 GIVEAWAY')
            .setDescription(`**Prix:** ${prize}\n\nRéagissez avec 🎉 pour participer!\n\n**Se termine:** <t:${endTimestamp}:R>`)
            .setColor(0xFFD700)
            .setFooter({ text: `Créé par ${message.author.tag}`, iconURL: message.author.displayAvatarURL() })
            .setTimestamp();

        message.channel.send({ embeds: [embed] }).then(giveawayMsg => {
            giveawayMsg.react('🎉');

            setTimeout(async () => {
                const fetchedMsg = await message.channel.messages.fetch(giveawayMsg.id);
                const reaction = fetchedMsg.reactions.cache.get('🎉');
                
                if (!reaction || reaction.users.cache.size <= 1) {
                    const noWinnerEmbed = new EmbedBuilder()
                        .setTitle('🎉 Giveaway terminé')
                        .setDescription(`**Prix:** ${prize}\n\n❌ Personne n'a participé au giveaway!`)
                        .setColor(0xFF0000)
                        .setTimestamp();
                    
                    return giveawayMsg.edit({ embeds: [noWinnerEmbed] });
                }

                const users = await reaction.users.fetch();
                const participants = users.filter(user => !user.bot).map(user => user.id);
                const winnerId = participants[Math.floor(Math.random() * participants.length)];
                const winner = await client.users.fetch(winnerId);

                const winnerEmbed = new EmbedBuilder()
                    .setTitle('🎉 Giveaway terminé')
                    .setDescription(`**Prix:** ${prize}\n\n🏆 **Gagnant:** ${winner}\n\nFélicitations! 🎊`)
                    .setColor(0x00FF00)
                    .setTimestamp();

                giveawayMsg.edit({ embeds: [winnerEmbed] });
                message.channel.send(`🎉 Félicitations ${winner}! Vous avez gagné: **${prize}**!`);
            }, durationMs);
        });

        message.delete().catch(() => {});
    }
};

