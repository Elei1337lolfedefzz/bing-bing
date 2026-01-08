const { EmbedBuilder } = require('discord.js');
const { hasAdminRole } = require('../utils/checkAdmin');

const RANKER_ROLE_ID = '1458566143177392241';

module.exports = {
    data: {
        name: 'unrank',
        description: 'Retire le rôle admin d\'un membre'
    },
    async execute(message, args, client) {
        if (!message.member.roles.cache.has(RANKER_ROLE_ID)) {
            return message.reply('❌ Vous n\'avez pas le rôle requis pour utiliser cette commande!');
        }

        const target = message.mentions.members.first();
        
        if (!target) {
            return message.reply('❌ Veuillez mentionner le membre à qui retirer le rôle admin!');
        }

        const adminRoleId = '1458902293775646851';
        const adminRole = message.guild.roles.cache.get(adminRoleId);

        if (!adminRole) {
            return message.reply('❌ Le rôle admin est introuvable!');
        }

        if (!target.roles.cache.has(adminRoleId)) {
            return message.reply(`❌ ${target.user.tag} n'a pas le rôle admin!`);
        }

        try {
            await target.roles.remove(adminRole);
            
            const embed = new EmbedBuilder()
                .setTitle('✅ Rôle retiré')
                .setDescription(`Le rôle admin a été retiré à ${target.user.tag}!`)
                .setColor(0xFF0000)
                .addFields(
                    { name: '👤 Membre', value: `${target.user.tag}`, inline: true },
                    { name: '👮 Administrateur', value: `${message.author.tag}`, inline: true },
                    { name: '🎭 Rôle', value: `${adminRole.name}`, inline: false }
                )
                .setTimestamp();

            message.reply({ embeds: [embed] });
        } catch (error) {
            message.reply('❌ Erreur lors du retrait du rôle! Vérifiez que le bot a les permissions nécessaires.');
            console.error(error);
        }
    }
};

