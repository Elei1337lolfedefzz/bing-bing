const { EmbedBuilder, PermissionFlagsBits } = require('discord.js');
const { hasAdminRole } = require('../utils/checkAdmin');

module.exports = {
    data: {
        name: 'clear',
        description: 'Supprime un nombre de messages'
    },
    async execute(message, args, client) {
        if (!hasAdminRole(message.member)) {
            return message.reply('❌ Vous n\'avez pas le rôle admin requis pour utiliser cette commande!');
        }

        const amount = parseInt(args[0]);
        
        if (isNaN(amount) || amount < 1 || amount > 100) {
            return message.reply('❌ Veuillez spécifier un nombre entre 1 et 100!');
        }

        try {
            const deleted = await message.channel.bulkDelete(amount + 1, true);
            
            const embed = new EmbedBuilder()
                .setTitle('🗑️ Messages supprimés')
                .setDescription(`✅ ${deleted.size - 1} message(s) supprimé(s)`)
                .setColor(0x00FF00)
                .setTimestamp();

            const reply = await message.channel.send({ embeds: [embed] });
            setTimeout(() => reply.delete().catch(() => {}), 3000);
        } catch (error) {
            message.reply('❌ Impossible de supprimer les messages! (Les messages de plus de 14 jours ne peuvent pas être supprimés)');
            console.error(error);
        }
    }
};

