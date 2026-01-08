const { EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');

module.exports = {
    data: {
        name: 'help',
        description: 'Affiche la liste des commandes disponibles'
    },
    async execute(message, args, client) {
        const pages = [
            {
                title: '🔧 ━━━ Modération ━━━',
                description: 'Commandes de modération du serveur',
                color: 0xFF0000,
                fields: [
                    {
                        name: '🔧 ━━━ Modération ━━━',
                        value: 
                            '`+ban <@membre> [raison]` - Bannit un membre du serveur\n' +
                            '`+kick <@membre> [raison]` - Expulse un membre du serveur\n' +
                            '`+mute <@membre> [durée] [raison]` - Rend muet un membre\n' +
                            '`+unmute <@membre>` - Retire le mute d\'un membre\n' +
                            '`+clear <nombre>` - Supprime des messages (1-100)\n' +
                            '`+warn <@membre> [raison]` - Avertit un membre\n' +
                            '`+warnlist <@membre>` - Liste les avertissements d\'un membre\n' +
                            '`+lock [channel]` - Verrouille un channel\n' +
                            '`+unlock [channel]` - Déverrouille un channel\n' +
                            '`+rank <@membre>` - Donne le rôle admin à un membre\n' +
                            '`+unrank <@membre>` - Retire le rôle admin d\'un membre\n' +
                            '`+ranklist` - Liste les membres avec le rôle admin',
                        inline: false
                    }
                ]
            },
            {
                title: 'ℹ️ ━━━ Informations ━━━',
                description: 'Commandes d\'informations',
                color: 0x5865F2,
                fields: [
                    {
                        name: 'ℹ️ ━━━ Informations ━━━',
                        value: 
                            '`+help` - Affiche cette liste de commandes\n' +
                            '`+ping` - Affiche la latence du bot\n' +
                            '`+userinfo [@membre]` - Informations sur un utilisateur\n' +
                            '`+serverinfo` - Informations sur le serveur\n' +
                            '`+pic [@membre]` - Affiche la photo de profil d\'un utilisateur\n' +
                            '`+banner [@membre]` - Affiche la bannière d\'un utilisateur\n' +
                            '`+level [@membre]` - Affiche le niveau et XP\n' +
                            '`+leaderboard` - Affiche le classement des niveaux',
                        inline: false
                    }
                ]
            },
            {
                title: '🎮 ━━━ Utilitaires ━━━',
                description: 'Commandes utilitaires',
                color: 0x00FF00,
                fields: [
                    {
                        name: '🎮 ━━━ Utilitaires ━━━',
                        value: 
                        '`+poll <question>` - Crée un sondage avec réactions\n' +
                        '`+8ball <question>` - Pose une question à la boule magique\n' +
                        '`+flip` - Lance une pièce (Pile/Face)\n' +
                        '`+choose <opt1> | <opt2> | ...` - Choisit entre plusieurs options\n' +
                        '`+giveaway <durée> <prix>` - Crée un giveaway',
                        inline: false
                    }
                ]
            },
            {
                title: '🎨 ━━━ Fun ━━━',
                description: 'Commandes fun et divertissement',
                color: 0xFFD700,
                fields: [
                    {
                        name: '🎨 ━━━ Fun ━━━',
                        value: 
                            '`+meme` - Affiche un meme aléatoire\n' +
                            '`+joke` - Raconte une blague\n' +
                            '`+hug <@membre>` - Fait un câlin à quelqu\'un\n' +
                            '`+kiss <@membre>` - Fait un bisou à quelqu\'un',
                        inline: false
                    }
                ]
            },
        ];

        let currentPage = 0;
        const createEmbed = (pageIndex) => {
            const page = pages[pageIndex];
            return new EmbedBuilder()
                .setTitle('📚 Guide des commandes')
                .setDescription(`**${page.title}**\n\n${page.description}\n\nUtilisez les boutons ci-dessous pour naviguer entre les pages.`)
                .setColor(page.color)
                .setThumbnail(client.user.displayAvatarURL())
                .addFields(page.fields)
                .setFooter({ 
                    text: `Page ${pageIndex + 1}/${pages.length} • ${client.commands.size} commandes disponibles • Demandé par ${message.author.tag}`, 
                    iconURL: message.author.displayAvatarURL() 
                })
                .setTimestamp();
        };

        const previousButton = new ButtonBuilder()
            .setCustomId('help_previous')
            .setLabel('⬅️')
            .setStyle(ButtonStyle.Primary)
            .setDisabled(currentPage === 0);

        const nextButton = new ButtonBuilder()
            .setCustomId('help_next')
            .setLabel('➡️')
            .setStyle(ButtonStyle.Primary)
            .setDisabled(currentPage === pages.length - 1);

        const row = new ActionRowBuilder()
            .addComponents(previousButton, nextButton);

        const helpMessage = await message.reply({ 
            embeds: [createEmbed(currentPage)], 
            components: [row] 
        });

        const collector = helpMessage.createMessageComponentCollector({
            filter: (interaction) => {
                if (interaction.user.id !== message.author.id) {
                    interaction.reply({ content: '❌ Ce n\'est pas toi qui a fait la commande `+help` !', ephemeral: true });
                    return false;
                }
                return true;
            },
            time: 300000 // 5 minutes
        });

        collector.on('collect', async (interaction) => {
            if (interaction.customId === 'help_previous') {
                currentPage = Math.max(0, currentPage - 1);
            } else if (interaction.customId === 'help_next') {
                currentPage = Math.min(pages.length - 1, currentPage + 1);
            }

            const updatedPreviousButton = new ButtonBuilder()
                .setCustomId('help_previous')
                .setLabel('⬅️')
                .setStyle(ButtonStyle.Primary)
                .setDisabled(currentPage === 0);

            const updatedNextButton = new ButtonBuilder()
                .setCustomId('help_next')
                .setLabel('➡️')
                .setStyle(ButtonStyle.Primary)
                .setDisabled(currentPage === pages.length - 1);

            const updatedRow = new ActionRowBuilder()
                .addComponents(updatedPreviousButton, updatedNextButton);

            await interaction.update({
                embeds: [createEmbed(currentPage)],
                components: [updatedRow]
            });
        });

        collector.on('end', async () => {
            const disabledPreviousButton = new ButtonBuilder()
                .setCustomId('help_previous')
                .setLabel('⬅️')
                .setStyle(ButtonStyle.Primary)
                .setDisabled(true);

            const disabledNextButton = new ButtonBuilder()
                .setCustomId('help_next')
                .setLabel('➡️')
                .setStyle(ButtonStyle.Primary)
                .setDisabled(true);

            const disabledRow = new ActionRowBuilder()
                .addComponents(disabledPreviousButton, disabledNextButton);

            try {
                await helpMessage.edit({ components: [disabledRow] });
            } catch (error) {}
        });
    }
};

