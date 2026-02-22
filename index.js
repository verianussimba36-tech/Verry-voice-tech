const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
require('dotenv').config();

const client = new Client({
  authStrategy: new LocalAuth(),
});

// QR Code generation for authentication
client.on('qr', (qr) => {
  console.log('Scan this QR code with your WhatsApp to authenticate:');
  qrcode.generate(qr, { small: true });
});

// Bot is ready
client.on('ready', () => {
  console.log('✅ Bot is ready!');
});

// Handle incoming messages
client.on('message', async (message) => {
  const chat = await message.getChat();
  
  // Group management commands
  if (message.body === '!help') {
    message.reply(`
🤖 **Verry Voice Tech Bot - Commands:**

**Group Management:**
  !members - Show all group members
  !info - Show group info
  !mute - Mute group for 1 hour
  !unmute - Unmute group

**General Chat:**
  !hello - Bot says hello
  !time - Show current time
  !echo [text] - Echo your message
  !joke - Get a random joke

**Fun:**
  !dice - Roll a dice
  !coin - Flip a coin

Type any command to get started!
    `);
  }

  // Command: Hello
  if (message.body === '!hello') {
    message.reply('👋 Hello! I\'m Verry Voice Tech Bot. How can I help you today?');
  }

  // Command: Members (group only)
  if (message.body === '!members' && chat.isGroup) {
    const participants = chat.participants;
    let membersList = '👥 **Group Members:**\n';
    participants.forEach((participant, index) => {
      membersList += `${index + 1}. ${participant.name || participant.id.user}\n`;
    });
    message.reply(membersList);
  }

  // Command: Group Info (group only)
  if (message.body === '!info' && chat.isGroup) {
    const groupInfo = `
📋 **Group Information:**
  Name: ${chat.name}
  Members: ${chat.participants.length}
  Created: ${new Date(chat.createdAt * 1000).toLocaleDateString()}
  Description: ${chat.description || 'No description'}
    `;
    message.reply(groupInfo);
  }

  // Command: Echo
  if (message.body.startsWith('!echo ')) {
    const echoText = message.body.slice(6);
    message.reply(`🔊 Echo: ${echoText}`);
  }

  // Command: Current Time
  if (message.body === '!time') {
    const now = new Date();
    message.reply(`⏰ Current time: ${now.toLocaleString()}`);
  }

  // Command: Dice Roll
  if (message.body === '!dice') {
    const roll = Math.floor(Math.random() * 6) + 1;
    message.reply(`🎲 You rolled: ${roll}`);
  }

  // Command: Coin Flip
  if (message.body === '!coin') {
    const flip = Math.random() < 0.5 ? 'Heads' : 'Tails';
    message.reply(`🪙 Result: ${flip}`);
  }

  // Command: Joke
  if (message.body === '!joke') {
    const jokes = [
      'Why don\'t scientists trust atoms? Because they make up everything!',
      'Why did the scarecrow win an award? He was outstanding in his field!',
      'What do you call a fake noodle? An impasta!',
      'Why don\'t eggs tell jokes? They\'d crack each other up!',
    ];
    const randomJoke = jokes[Math.floor(Math.random() * jokes.length)];
    message.reply(`😂 ${randomJoke}`);
  }

  // Command: Mute group
  if (message.body === '!mute' && chat.isGroup && message.isGroupMsg) {
    const muteTime = 60 * 60 * 1000; // 1 hour
    await chat.mute(muteTime);
    message.reply('🔇 Group muted for 1 hour');
  }

  // Command: Unmute group
  if (message.body === '!unmute' && chat.isGroup && message.isGroupMsg) {
    await chat.unmute();
    message.reply('🔊 Group unmuted');
  }

  // Log all messages
  console.log(`[${chat.name || 'Private'}] ${message.from}: ${message.body}`);
});

// Handle errors
client.on('error', (error) => {
  console.error('❌ Error:', error);
});

// Disconnect handler
client.on('disconnected', (reason) => {
  console.log('⚠️ Bot disconnected:', reason);
});

// Initialize client
client.initialize();

console.log('🚀 Verry Voice Tech Bot is starting...');
