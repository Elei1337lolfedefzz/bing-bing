const { EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');
const { getXPNeededForNextLevel } = require('../utils/levelSystem');

module.exports = {
    data: {
        name: 'leaderboard',
        description: 'Affiche le classement des niveaux'
    },
    async execute(message, args, client) {
        const levelsPath = path.join(__dirname, '..', 'data', 'levels.json');
        let levels = {};
        
        if (fs.existsSync(levelsPath)) {
            levels = JSON.parse(fs.readFileSync(levelsPath, 'utf8'));
        }
        
        const guildId = message.guild.id;
        if (!levels[guildId]) {
            return message.reply('❌ Aucun classement disponible pour ce serveur!');
        }
        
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
            })
            .slice(0, 10);
        
        if (sortedUsers.length === 0) {
            return message.reply('❌ Aucun utilisateur dans le classement!');
        }
        
        const leaderboard = sortedUsers.map(([userId, data], index) => {
            const user = client.users.cache.get(userId);
            const username = user ? user.tag : 'Utilisateur inconnu';
            const level = data.level || 0;
            const xp = data.xp || 0;
            const neededXP = getXPNeededForNextLevel(level);
            const voiceTime = data.voiceTime || 0;
            
            const hours = Math.floor(voiceTime / 3600);
            const minutes = Math.floor((voiceTime % 3600) / 60);
            const voiceTimeFormatted = hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;
            
            const medal = index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `${index + 1}.`;
            
            return `${medal} **${username}** - Niveau ${level} (${xp}/${neededXP} XP) | 🎤 ${voiceTimeFormatted}`;
        }).join('\n');
        
        const embed = new EmbedBuilder()
            .setTitle('🏆 Classement des niveaux')
            .setDescription(leaderboard)
            .setColor(0xFFD700)
            .setFooter({ text: `Demandé par ${message.author.tag}`, iconURL: message.author.displayAvatarURL() })
            .setTimestamp();
        
        message.reply({ embeds: [embed] });
    }
};

