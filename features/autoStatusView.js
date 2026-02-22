// Auto Status View Feature
// Automatically views all statuses in the chat

module.exports = {
  name: 'autoStatusView',
  description: 'Automatically view all statuses',
  
  async execute(client) {
    client.on('message', async (message) => {
      if (message.type === 'ptt' || message.type === 'image' || message.type === 'video') {
        // Auto view status
        if (message.mediaData && message.mediaData.mediaStage === 'ENCRYPTING') {
          try {
            await message.react('👁️');
          } catch (error) {
            console.log('Error viewing status:', error);
          }
        }
      }
    });
  }
};