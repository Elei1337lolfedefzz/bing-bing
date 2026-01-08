const { EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle, PermissionFlagsBits } = require('discord.js');
const { hasAdminRole } = require('../utils/checkAdmin');

module.exports = {
    data: {
        name: 'ticket',
        description: 'Crée le message de tickets avec bouton (admin seulement)'
    },
    async execute(message, args, client) {
        if (!hasAdminRole(message.member)) {
            return message.reply('❌ Vous n\'avez pas le rôle admin requis pour utiliser cette commande!');
        }

        const ticketChannelId = '1458556514116833495';
        const ticketChannel = message.guild.channels.cache.get(ticketChannelId);

        if (!ticketChannel) {
            return message.reply('❌ Channel de tickets introuvable!');
        }

        const embed = new EmbedBuilder()
            .setTitle('🎫 Système de Tickets')
            .setDescription(
                'Besoin d\'aide ? Créez un ticket en cliquant sur le bouton ci-dessous!\n\n' +
                '**Comment ça marche ?**\n' +
                '1️⃣ Cliquez sur le bouton "Créer un ticket"\n' +
                '2️⃣ Entrez la raison de votre ticket\n' +
                '3️⃣ Un channel privé sera créé pour vous\n\n' +
                'Un membre du staff vous répondra dès que possible!'
            )
            .setColor(0x5865F2)
            .setFooter({ text: message.guild.name, iconURL: message.guild.iconURL() })
            .setTimestamp();

        const button = new ButtonBuilder()
            .setCustomId('create_ticket')
            .setLabel('🎫 Créer un ticket')
            .setStyle(ButtonStyle.Primary);

        const row = new ActionRowBuilder()
            .addComponents(button);

        await ticketChannel.send({ embeds: [embed], components: [row] });
        message.reply('✅ Message de tickets créé avec succès!');
    }
};

