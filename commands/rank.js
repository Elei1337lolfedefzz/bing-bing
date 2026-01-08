const { EmbedBuilder } = require('discord.js');
const { hasAdminRole } = require('../utils/checkAdmin');

const RANKER_ROLE_ID = '1458566143177392241';

module.exports = {
    data: {
        name: 'rank',
        description: 'Donne le rôle admin à un membre'
    },
    async execute(message, args, client) {
        if (!message.member.roles.cache.has(RANKER_ROLE_ID)) {
            return message.reply('❌ Vous n\'avez pas le rôle requis pour utiliser cette commande!');
        }

        const target = message.mentions.members.first();
        
        if (!target) {
            return message.reply('❌ Veuillez mentionner le membre à qui donner le rôle admin!');
        }

        const adminRoleId = '1458902293775646851';
        const adminRole = message.guild.roles.cache.get(adminRoleId);

        if (!adminRole) {
            return message.reply('❌ Le rôle admin est introuvable!');
        }

        if (target.roles.cache.has(adminRoleId)) {
            return message.reply(`❌ ${target.user.tag} a déjà le rôle admin!`);
        }

        try {
            await target.roles.add(adminRole);
            
            const embed = new EmbedBuilder()
                .setTitle('✅ Rôle attribué')
                .setDescription(`Le rôle admin a été attribué à ${target.user.tag}!`)
                .setColor(0x00FF00)
                .addFields(
                    { name: '👤 Membre', value: `${target.user.tag}`, inline: true },
                    { name: '👮 Administrateur', value: `${message.author.tag}`, inline: true },
                    { name: '🎭 Rôle', value: `${adminRole.name}`, inline: false }
                )
                .setTimestamp();

            message.reply({ embeds: [embed] });
        } catch (error) {
            message.reply('❌ Erreur lors de l\'attribution du rôle! Vérifiez que le bot a les permissions nécessaires.');
            console.error(error);
        }
    }
};

