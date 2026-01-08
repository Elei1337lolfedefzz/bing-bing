const { EmbedBuilder, PermissionFlagsBits } = require('discord.js');
const { hasAdminRole } = require('../utils/checkAdmin');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: {
        name: 'warn',
        description: 'Avertit un membre'
    },
    async execute(message, args, client) {
        if (!hasAdminRole(message.member)) {
            return message.reply('❌ Vous n\'avez pas le rôle admin requis pour utiliser cette commande!');
        }

        const target = message.mentions.members.first();
        if (!target) {
            return message.reply('❌ Veuillez mentionner le membre à avertir!');
        }

        if (target.id === message.author.id) {
            return message.reply('❌ Vous ne pouvez pas vous avertir vous-même!');
        }

        const reason = args.slice(1).join(' ') || 'Aucune raison spécifiée';
        const warnsPath = path.join(__dirname, '..', 'data', 'warns.json');
        let warns = {};
        
        if (fs.existsSync(warnsPath)) {
            warns = JSON.parse(fs.readFileSync(warnsPath, 'utf8'));
        }
        
        const guildId = message.guild.id;
        const userId = target.id;
        
        if (!warns[guildId]) {
            warns[guildId] = {};
        }
        
        if (!warns[guildId][userId]) {
            warns[guildId][userId] = [];
        }
        
        warns[guildId][userId].push({
            reason: reason,
            moderator: message.author.tag,
            moderatorId: message.author.id,
            timestamp: Date.now()
        });
        
        fs.writeFileSync(warnsPath, JSON.stringify(warns, null, 2));

        const embed = new EmbedBuilder()
            .setTitle('⚠️ Avertissement')
            .setColor(0xFFFF00)
            .addFields(
                { name: '👤 Membre', value: `${target.user.tag}`, inline: true },
                { name: '👮 Modérateur', value: `${message.author.tag}`, inline: true },
                { name: '📝 Raison', value: reason, inline: false },
                { name: '📊 Total d\'avertissements', value: `${warns[guildId][userId].length}`, inline: true }
            )
            .setTimestamp();

        try {
            await target.send({ embeds: [embed] }).catch(() => {});
            message.reply({ embeds: [embed] });
        } catch (error) {
            message.reply('❌ Impossible d\'envoyer l\'avertissement!');
            console.error(error);
        }
    }
};

