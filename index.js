const { Client, GatewayIntentBits } = require('discord.js');
const { joinVoiceChannel, getVoiceConnection, entersState, VoiceConnectionStatus } = require('@discordjs/voice');
require('dotenv').config();

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildVoiceStates,
  ],
});

client.once('ready', () => {
  console.log(`✅ Bot connecté en tant que ${client.user.tag}`);
});

client.on('messageCreate', async (message) => {
  if (message.author.bot) return;

  // Commande /joininfini
  if (message.content.trim() === '/joininfini') {
    const member = message.member;

    if (!member?.voice?.channel) {
      return message.reply('❌ Tu dois être dans un salon vocal pour utiliser cette commande !');
    }

    const voiceChannel = member.voice.channel;

    // Vérifier si déjà connecté dans ce serveur
    const existingConnection = getVoiceConnection(message.guild.id);
    if (existingConnection) {
      return message.reply('✅ Je suis déjà dans un salon vocal !');
    }

    try {
      const connection = joinVoiceChannel({
        channelId: voiceChannel.id,
        guildId: message.guild.id,
        adapterCreator: message.guild.voiceAdapterCreator,
        selfDeaf: true,
        selfMute: true,
      });

      // Garder la connexion vivante indéfiniment
      connection.on(VoiceConnectionStatus.Disconnected, async () => {
        try {
          // Tenter de se reconnecter automatiquement
          await Promise.race([
            entersState(connection, VoiceConnectionStatus.Signalling, 5_000),
            entersState(connection, VoiceConnectionStatus.Connecting, 5_000),
          ]);
        } catch (error) {
          // Si la reconnexion échoue, rejoindre à nouveau
          console.log('🔄 Reconnexion en cours...');
          try {
            joinVoiceChannel({
              channelId: voiceChannel.id,
              guildId: message.guild.id,
              adapterCreator: message.guild.voiceAdapterCreator,
              selfDeaf: true,
              selfMute: true,
            });
          } catch (err) {
            console.error('Erreur de reconnexion:', err);
          }
        }
      });

      await entersState(connection, VoiceConnectionStatus.Ready, 30_000);
      message.reply(`✅ Je suis maintenant dans **${voiceChannel.name}** et j'y resterai indéfiniment !`);
      console.log(`🔊 Connecté à ${voiceChannel.name} dans ${message.guild.name}`);

    } catch (error) {
      console.error('Erreur de connexion vocale:', error);
      message.reply('❌ Impossible de rejoindre le salon vocal.');
    }
  }

  // Commande /leaveinfini
  if (message.content.trim() === '/leaveinfini') {
    const connection = getVoiceConnection(message.guild.id);

    if (!connection) {
      return message.reply('❌ Je ne suis dans aucun salon vocal !');
    }

    connection.destroy();
    message.reply('👋 J\'ai quitté le salon vocal !');
    console.log(`🔇 Déconnecté du vocal dans ${message.guild.name}`);
  }
});

// Garder le bot vivant (utile pour certains hébergeurs)
setInterval(() => {
  console.log(`💓 Heartbeat - ${new Date().toLocaleTimeString()} - Bot actif`);
}, 30000);

client.login(process.env.DISCORD_TOKEN);
