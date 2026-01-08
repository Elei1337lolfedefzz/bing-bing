const { Client, GatewayIntentBits, Collection, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle, ModalBuilder, TextInputBuilder, TextInputStyle, PermissionFlagsBits, ChannelType } = require('discord.js');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.GuildModeration,
        GatewayIntentBits.GuildVoiceStates,
        GatewayIntentBits.GuildVoiceStates
    ]
});

client.commands = new Collection();
const spamTracker = new Map();
const voiceTimeTracker = new Map();
const voiceTimeTracker = new Map();

const commandsPath = path.join(__dirname, 'commands');
if (fs.existsSync(commandsPath)) {
    const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));
    
    for (const file of commandFiles) {
        const filePath = path.join(commandsPath, file);
        const command = require(filePath);
        
        if ('data' in command && 'execute' in command) {
            client.commands.set(command.data.name, command);
            console.log(`✅ Commande chargée: ${command.data.name}`);
        } else {
            console.log(`⚠️ La commande ${filePath} n'a pas les propriétés "data" et "execute".`);
        }
    }
}

client.once('ready', async () => {
    console.log(`🤖 Bot connecté en tant que ${client.user.tag}!`);
    console.log(`📊 Servant ${client.guilds.cache.size} serveur(s)`);
    
    try {
        await client.user.setPresence({
            activities: [{
                name: '+help | Dev by @chelgoumi',
                type: 'WATCHING'
            }],
            status: 'online'
        });
    } catch (error) {
        console.error('Erreur lors de la mise à jour de la présence:', error);
    }
    
    const startupChannelId = '1458556479249453137';
    for (const guild of client.guilds.cache.values()) {
        const channel = guild.channels.cache.get(startupChannelId);
        if (channel) {
            try {
                const startupEmbed = new EmbedBuilder()
                    .setTitle('🤖 Bot en ligne')
                    .setDescription(
                        `Le bot **${client.user.tag}** est maintenant en ligne ! 🟢\n\n` +
                        `**Statistiques:**\n` +
                        `• ${client.guilds.cache.size} serveur(s)\n` +
                        `• ${client.commands.size} commande(s) disponible(s)\n\n` +
                        `Utilisez \`+help\` pour voir toutes les commandes !`
                    )
                    .setColor(0x00FF00)
                    .setThumbnail(client.user.displayAvatarURL())
                    .setFooter({ text: 'Dev by @chelgoumi', iconURL: client.user.displayAvatarURL() })
                    .setTimestamp();
                
                await channel.send({ embeds: [startupEmbed] });
                console.log(`✅ Message de démarrage envoyé dans ${guild.name}`);

                const messages = await channel.messages.fetch({ limit: 10 });
                const existingTicketMessage = messages.find(msg => 
                    msg.author.id === client.user.id && 
                    msg.embeds.length > 0 && 
                    msg.embeds[0].title === '🎫 Système de Tickets' &&
                    msg.components.length > 0
                );

                if (!existingTicketMessage) {
                    const ticketEmbed = new EmbedBuilder()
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
                        .setFooter({ text: guild.name, iconURL: guild.iconURL() })
                        .setTimestamp();

                    const button = new ButtonBuilder()
                        .setCustomId('create_ticket')
                        .setLabel('🎫 Créer un ticket')
                        .setStyle(ButtonStyle.Primary);

                    const row = new ActionRowBuilder().addComponents(button);

                    await channel.send({ embeds: [ticketEmbed], components: [row] });
                    console.log(`✅ Message de tickets créé dans ${guild.name}`);
                } else {
                    console.log(`ℹ️ Message de tickets déjà présent dans ${guild.name}`);
                }
            } catch (error) {
                console.error(`❌ Erreur lors de l'envoi des messages dans ${guild.name}:`, error);
            }
        }
    }
    
    setInterval(() => {
        const now = Date.now();
        const tenSecondsAgo = now - 10000;
        
        for (const [key, messages] of spamTracker.entries()) {
            const recentMessages = messages.filter(timestamp => timestamp > tenSecondsAgo);
            if (recentMessages.length === 0) {
                spamTracker.delete(key);
            } else {
                spamTracker.set(key, recentMessages);
            }
        }
    }, 5 * 60 * 1000);
});

client.on('guildMemberAdd', async member => {
    const welcomeChannelId = '1458556504188653689';
    const channel = member.guild.channels.cache.get(welcomeChannelId);
    
    if (!channel) {
        console.log(`⚠️ Channel de bienvenue (${welcomeChannelId}) introuvable`);
        return;
    }

    const embed = new EmbedBuilder()
        .setTitle('🎉 Bienvenue !')
        .setDescription(
            `Salut ${member} ! Bienvenue sur **${member.guild.name}** ! 👋\n\n` +
            `Nous sommes maintenant **${member.guild.memberCount}** membres ! 🎊\n\n` +
            `N'hésite pas à lire les règles et à te présenter ! 😊`
        )
        .setColor(0x00FF00)
        .setThumbnail(member.user.displayAvatarURL({ dynamic: true }))
        .addFields(
            { 
                name: '📚 Commandes utiles', 
                value: 'Utilise `+help` pour voir toutes les commandes disponibles !', 
                inline: false 
            }
        )
        .setFooter({ text: `ID: ${member.id}` })
        .setTimestamp();

    try {
        await channel.send({ content: `${member}`, embeds: [embed] });
    } catch (error) {
        console.error('Erreur lors de l\'envoi du message de bienvenue:', error);
    }
});

client.on('messageCreate', async message => {
    if (message.author.bot) return;
    if (!message.guild) return;
    
    const userId = message.author.id;
    const guildId = message.guild.id;
    const key = `${guildId}_${userId}`;
    const now = Date.now();
    
    if (!spamTracker.has(key)) {
        spamTracker.set(key, []);
    }
    
    const userMessages = spamTracker.get(key);
    userMessages.push(now);
    
    const tenSecondsAgo = now - 10000;
    const recentMessages = userMessages.filter(timestamp => timestamp > tenSecondsAgo);
    spamTracker.set(key, recentMessages);
    
    if (recentMessages.length >= 6) {
        const member = message.member;
        
        if (member && !member.user.bot) {
            try {
                await member.timeout(300000, 'Flood');
                
                const messagesToDelete = await message.channel.messages.fetch({ limit: 10 });
                const userMessagesToDelete = messagesToDelete.filter(msg => msg.author.id === userId);
                
                if (userMessagesToDelete.size > 0) {
                    await message.channel.bulkDelete(userMessagesToDelete, true).catch(() => {});
                }
                
                const embed = new EmbedBuilder()
                    .setTitle('🚫 Anti-flood activé')
                    .setDescription(
                        `${member} a été automatiquement muté pendant **5 minutes** pour flood.\n\n` +
                        `**Raison:** Plus de 6 messages envoyés très rapidement.`
                    )
                    .setColor(0xFF0000)
                    .setTimestamp();
                
                await message.channel.send({ embeds: [embed] }).catch(() => {});
                spamTracker.delete(key);
                console.log(`🛡️ Anti-flood: ${member.user.tag} a été muté pour flood`);
                return;
            } catch (error) {
                console.error('Erreur lors de la muting anti-flood:', error);
            }
        }
    }
    
    const prefix = '+';
    if (!message.content.startsWith(prefix)) {
        const levelsPath = path.join(__dirname, 'data', 'levels.json');
        let levels = {};
        
        if (fs.existsSync(levelsPath)) {
            levels = JSON.parse(fs.readFileSync(levelsPath, 'utf8'));
        }
        
        if (!levels[guildId]) {
            levels[guildId] = {};
        }
        
        if (!levels[guildId][userId]) {
            levels[guildId][userId] = { xp: 0, level: 0, voiceTime: 0 };
        }
        
        const xpGained = Math.floor(Math.random() * 11) + 15;
        levels[guildId][userId].xp += xpGained;
        
        const { getXPNeededForNextLevel } = require('./utils/levelSystem');
        const currentLevel = levels[guildId][userId].level;
        const neededXP = getXPNeededForNextLevel(currentLevel);
        
        if (levels[guildId][userId].xp >= neededXP) {
            levels[guildId][userId].level += 1;
            levels[guildId][userId].xp -= neededXP;
            
            const embed = new EmbedBuilder()
                .setTitle('🎉 Niveau supérieur !')
                .setDescription(`Félicitations ${message.author}! Vous êtes maintenant niveau **${levels[guildId][userId].level}** ! 🎊`)
                .setColor(0xFFD700)
                .setTimestamp();
            
            message.channel.send({ embeds: [embed] }).catch(() => {});
        }
        
        fs.writeFileSync(levelsPath, JSON.stringify(levels, null, 2));
        return;
    }
    
    const args = message.content.slice(prefix.length).trim().split(/ +/);
    const commandName = args.shift().toLowerCase();
    const command = client.commands.get(commandName);
    
    if (!command) {
        return;
    }
    
    try {
        await command.execute(message, args, client);
    } catch (error) {
        console.error(`Erreur lors de l'exécution de la commande ${commandName}:`, error);
        message.reply('❌ Une erreur s\'est produite lors de l\'exécution de cette commande!').catch(console.error);
    }
});

client.on('interactionCreate', async interaction => {
    if (interaction.isButton() && interaction.customId === 'create_ticket') {
        const existingTicket = interaction.guild.channels.cache.find(
            channel => channel.name === `ticket-${interaction.user.username}` && channel.type === ChannelType.GuildText
        );

        if (existingTicket) {
            return interaction.reply({
                content: `❌ Vous avez déjà un ticket ouvert: ${existingTicket}`,
                ephemeral: true
            });
        }

        const modal = new ModalBuilder()
            .setCustomId('ticket_modal')
            .setTitle('🎫 Créer un ticket');

        const reasonInput = new TextInputBuilder()
            .setCustomId('ticket_reason')
            .setLabel('Raison du ticket')
            .setStyle(TextInputStyle.Paragraph)
            .setPlaceholder('Décrivez votre problème ou votre demande...')
            .setRequired(true)
            .setMaxLength(1000);

        const firstActionRow = new ActionRowBuilder().addComponents(reasonInput);
        modal.addComponents(firstActionRow);

        await interaction.showModal(modal);
    }

    if (interaction.isModalSubmit() && interaction.customId === 'ticket_modal') {
        const reason = interaction.fields.getTextInputValue('ticket_reason') || 'Aucune raison spécifiée';

        try {
            const ticketChannelCreated = await interaction.guild.channels.create({
                name: `ticket-${interaction.user.username}`,
                type: ChannelType.GuildText,
                permissionOverwrites: [
                    {
                        id: interaction.guild.roles.everyone,
                        deny: [PermissionFlagsBits.ViewChannel],
                    },
                    {
                        id: interaction.user.id,
                        allow: [
                            PermissionFlagsBits.ViewChannel,
                            PermissionFlagsBits.SendMessages,
                            PermissionFlagsBits.ReadMessageHistory,
                        ],
                    },
                    {
                        id: client.user.id,
                        allow: [
                            PermissionFlagsBits.ViewChannel,
                            PermissionFlagsBits.SendMessages,
                            PermissionFlagsBits.ReadMessageHistory,
                        ],
                    },
                ],
            });

            const ticketEmbed = new EmbedBuilder()
                .setTitle('🎫 Ticket de support')
                .setDescription(
                    `**Créé par:** ${interaction.user.tag}\n` +
                    `**Raison:** ${reason}\n\n` +
                    `Un membre du staff vous répondra bientôt!\n\n` +
                    `Utilisez le bouton ci-dessous pour fermer ce ticket.`
                )
                .setColor(0x5865F2)
                .setTimestamp();

            const closeButton = new ButtonBuilder()
                .setCustomId(`close_ticket_${ticketChannelCreated.id}`)
                .setLabel('🔒 Fermer le ticket')
                .setStyle(ButtonStyle.Danger);

            const closeRow = new ActionRowBuilder().addComponents(closeButton);

            await ticketChannelCreated.send({
                content: `${interaction.user}`,
                embeds: [ticketEmbed],
                components: [closeRow]
            });

            await interaction.reply({
                content: `✅ Votre ticket a été créé: ${ticketChannelCreated}`,
                ephemeral: true
            });

            const ticketChannelId = '1458556514116833495';
            const ticketChannel = interaction.guild.channels.cache.get(ticketChannelId);
            
            if (ticketChannel) {
                const notificationEmbed = new EmbedBuilder()
                    .setTitle('🎫 Nouveau ticket')
                    .setDescription(`Un nouveau ticket a été créé: ${ticketChannelCreated}\n**Par:** ${interaction.user.tag}`)
                    .setColor(0x00FF00)
                    .setTimestamp();

                ticketChannel.send({ embeds: [notificationEmbed] }).catch(() => {});
            }

        } catch (error) {
            await interaction.reply({
                content: '❌ Erreur lors de la création du ticket!',
                ephemeral: true
            });
            console.error(error);
        }
    }

    if (interaction.isButton() && interaction.customId.startsWith('close_ticket_')) {
        const channelId = interaction.customId.replace('close_ticket_', '');
        const ticketChannel = interaction.guild.channels.cache.get(channelId);

        if (!ticketChannel || !ticketChannel.name.startsWith('ticket-')) {
            return interaction.reply({
                content: '❌ Ce channel n\'est pas un ticket!',
                ephemeral: true
            });
        }

        const isTicketOwner = ticketChannel.name.includes(interaction.user.username);
        const hasManageChannels = interaction.member.permissions.has(PermissionFlagsBits.ManageChannels);

        if (!isTicketOwner && !hasManageChannels) {
            return interaction.reply({
                content: '❌ Vous ne pouvez fermer que vos propres tickets!',
                ephemeral: true
            });
        }

        try {
            const closeEmbed = new EmbedBuilder()
                .setTitle('🔒 Ticket fermé')
                .setDescription(`Ce ticket a été fermé par ${interaction.user.tag}`)
                .setColor(0xFF0000)
                .setTimestamp();

            await ticketChannel.send({ embeds: [closeEmbed] });
            
            setTimeout(async () => {
                await ticketChannel.delete().catch(() => {});
            }, 5000);

            await interaction.reply({
                content: '✅ Le ticket sera supprimé dans 5 secondes...',
                ephemeral: true
            });

        } catch (error) {
            await interaction.reply({
                content: '❌ Erreur lors de la fermeture du ticket!',
                ephemeral: true
            });
            console.error(error);
        }
    }
});

client.on('voiceStateUpdate', async (oldState, newState) => {
    const userId = newState.member.id;
    const guildId = newState.guild.id;
    const key = `${guildId}_${userId}`;
    
    if (oldState.channelId === newState.channelId) return;
    
    if (newState.channelId && !oldState.channelId) {
        voiceTimeTracker.set(key, Date.now());
    } else if (!newState.channelId && oldState.channelId) {
        const joinTime = voiceTimeTracker.get(key);
        if (joinTime) {
            const timeSpent = Date.now() - joinTime;
            voiceTimeTracker.delete(key);
            
            const levelsPath = path.join(__dirname, 'data', 'levels.json');
            let levels = {};
            
            if (fs.existsSync(levelsPath)) {
                levels = JSON.parse(fs.readFileSync(levelsPath, 'utf8'));
            }
            
            if (!levels[guildId]) {
                levels[guildId] = {};
            }
            
            if (!levels[guildId][userId]) {
                levels[guildId][userId] = { xp: 0, level: 0, voiceTime: 0 };
            }
            
            levels[guildId][userId].voiceTime = (levels[guildId][userId].voiceTime || 0) + Math.floor(timeSpent / 1000);
            
            fs.writeFileSync(levelsPath, JSON.stringify(levels, null, 2));
        }
    }
});

client.on('error', error => {
    console.error('Erreur Discord.js:', error);
});

process.on('unhandledRejection', error => {
    console.error('Erreur non gérée:', error);
});

if (!process.env.DISCORD_TOKEN) {
    console.error('❌ ERREUR: DISCORD_TOKEN n\'est pas défini dans le fichier .env');
    process.exit(1);
}

client.login(process.env.DISCORD_TOKEN);
