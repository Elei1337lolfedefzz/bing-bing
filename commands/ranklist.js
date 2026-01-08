const { EmbedBuilder } = require('discord.js');
const { hasAdminRole, ADMIN_ROLE_ID } = require('../utils/checkAdmin');

module.exports = {
    data: {
        name: 'ranklist',
        description: 'Affiche la liste des membres avec le rôle admin'
    },
    async execute(message, args, client) {
        if (!hasAdminRole(message.member)) {
            return message.reply('❌ Vous n\'avez pas le rôle admin requis pour utiliser cette commande!');
        }

        const adminRole = message.guild.roles.cache.get(ADMIN_ROLE_ID);
        
        if (!adminRole) {
            return message.reply('❌ Le rôle admin est introuvable!');
        }

        const membersWithRole = adminRole.members.map(member => member.user.tag);
        
        if (membersWithRole.length === 0) {
            return message.reply('❌ Aucun membre n\'a le rôle admin!');
        }

        const chunks = [];
        for (let i = 0; i < membersWithRole.length; i += 20) {
            chunks.push(membersWithRole.slice(i, i + 20));
        }

        const embed = new EmbedBuilder()
            .setTitle(`🎭 Liste des admins`)
            .setDescription(`**${adminRole.name}**\n\n${chunks[0].map((tag, index) => `${index + 1}. ${tag}`).join('\n')}`)
            .setColor(0x5865F2)
            .addFields(
                { name: '📊 Total', value: `${membersWithRole.length} membre(s)`, inline: true }
            )
            .setFooter({ text: `Demandé par ${message.author.tag}`, iconURL: message.author.displayAvatarURL() })
            .setTimestamp();

        if (chunks.length > 1) {
            embed.setDescription(`**${adminRole.name}**\n\n${chunks[0].map((tag, index) => `${index + 1}. ${tag}`).join('\n')}\n\n*Et ${membersWithRole.length - chunks[0].length} autre(s) membre(s)...*`);
        }

        message.reply({ embeds: [embed] });
    }
};

