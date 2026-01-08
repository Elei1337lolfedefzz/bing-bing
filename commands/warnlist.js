const { EmbedBuilder } = require('discord.js');
const { hasAdminRole } = require('../utils/checkAdmin');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: {
        name: 'warnlist',
        description: 'Affiche la liste des avertissements d\'un membre'
    },
    async execute(message, args, client) {
        if (!hasAdminRole(message.member)) {
            return message.reply('❌ Vous n\'avez pas le rôle admin requis pour utiliser cette commande!');
        }

        const target = message.mentions.members.first();
        if (!target) {
            return message.reply('❌ Veuillez mentionner le membre!');
        }

        const warnsPath = path.join(__dirname, '..', 'data', 'warns.json');
        let warns = {};
        
        if (fs.existsSync(warnsPath)) {
            warns = JSON.parse(fs.readFileSync(warnsPath, 'utf8'));
        }
        
        const guildId = message.guild.id;
        const userId = target.id;
        
        if (!warns[guildId] || !warns[guildId][userId] || warns[guildId][userId].length === 0) {
            return message.reply(`✅ ${target.user.tag} n'a aucun avertissement!`);
        }

        const userWarns = warns[guildId][userId];
        const warnList = userWarns.map((warn, index) => {
            const date = new Date(warn.timestamp);
            return `**${index + 1}.** ${warn.reason}\n👮 ${warn.moderator} • <t:${Math.floor(warn.timestamp / 1000)}:R>`;
        }).join('\n\n');

        const embed = new EmbedBuilder()
            .setTitle(`⚠️ Avertissements de ${target.user.tag}`)
            .setDescription(warnList)
            .setColor(0xFFFF00)
            .setThumbnail(target.user.displayAvatarURL({ dynamic: true }))
            .addFields(
                { name: '📊 Total', value: `${userWarns.length} avertissement(s)`, inline: true }
            )
            .setFooter({ text: `Demandé par ${message.author.tag}`, iconURL: message.author.displayAvatarURL() })
            .setTimestamp();

        message.reply({ embeds: [embed] });
    }
};

