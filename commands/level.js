const { EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');
const { getXPNeededForNextLevel } = require('../utils/levelSystem');

module.exports = {
    data: {
        name: 'level',
        description: 'Affiche votre niveau et XP'
    },
    async execute(message, args, client) {
        const levelsPath = path.join(__dirname, '..', 'data', 'levels.json');
        let levels = {};
        
        if (fs.existsSync(levelsPath)) {
            levels = JSON.parse(fs.readFileSync(levelsPath, 'utf8'));
        }
        
        const guildId = message.guild.id;
        const target = message.mentions.members.first() || message.member;
        const userId = target.id;
        
        if (!levels[guildId] || !levels[guildId][userId]) {
            return message.reply('❌ Vous n\'avez pas encore de niveau! Parlez dans le serveur pour gagner de l\'XP!');
        }
        
        const userData = levels[guildId][userId];
        const level = userData.level || 0;
        const xp = userData.xp || 0;
        const neededXP = getXPNeededForNextLevel(level);
        const progress = Math.min((xp / neededXP) * 100, 100);
        const progressBar = '█'.repeat(Math.floor(progress / 5)) + '░'.repeat(20 - Math.floor(progress / 5));
        const serverLevels = levels[guildId];
        const sortedUsers = Object.entries(serverLevels)
            .sort((a, b) => {
                const levelA = a[1].level || 0;
                const xpA = a[1].xp || 0;
                const levelB = b[1].level || 0;
                const xpB = b[1].xp || 0;
                
                if (levelA !== levelB) {
                    return levelB - levelA;
                }
                return xpB - xpA;
            });
        
        const rank = sortedUsers.findIndex(([id]) => id === userId) + 1;
        
        const embed = new EmbedBuilder()
            .setTitle(`📊 Niveau de ${target.user.tag}`)
            .setThumbnail(target.user.displayAvatarURL({ dynamic: true }))
            .setColor(0x5865F2)
            .addFields(
                { name: '🏆 Rang', value: `#${rank}`, inline: true },
                { name: '⭐ Niveau', value: `${level}`, inline: true },
                { name: '💯 XP', value: `${xp}/${neededXP}`, inline: true },
                { name: '📈 Progression', value: `${progressBar} ${progress.toFixed(1)}%`, inline: false }
            )
            .setFooter({ text: `Demandé par ${message.author.tag}`, iconURL: message.author.displayAvatarURL() })
            .setTimestamp();
        
        message.reply({ embeds: [embed] });
    }
};

