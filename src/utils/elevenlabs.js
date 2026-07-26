// ElevenLabs Text-to-Speech Integration helper

// Map of voice styles to default ElevenLabs voice IDs
export const voiceMap = {
  comforting: "21m00Tcm4TlvDq8ikWAM", // Rachel
  calming: "EXAVITQu4vr4xnSDxMaL",    // Bella
  motivational: "pNInz6obpgqjVWt2A4gY", // Adam
  emergency: "ErXwobaYiN019PkySvjV"    // Antoni
};

/**
 * Generates an audio blob from text using ElevenLabs Text-to-Speech API.
 * 
 * @param {string} text - Story text to narrate.
 * @param {string} narratorStyle - 'comforting', 'calming', 'motivational', or 'emergency'.
 * @returns {Promise<Blob>} Binary audio blob.
 */
export async function generateTTS(text, narratorStyle = "comforting") {
  const apiKey = import.meta.env.VITE_ELEVENLABS_API_KEY;

  if (!apiKey) {
    throw new Error("ElevenLabs API key is not configured in .env file.");
  }

  const voiceId = voiceMap[narratorStyle] || voiceMap.comforting;
  const endpoint = `https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`;

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "xi-api-key": apiKey,
      "accept": "audio/mpeg"
    },
    body: JSON.stringify({
      text: text,
      model_id: "eleven_multilingual_v2",
      voice_settings: {
        stability: 0.75, // higher stability for steady narration
        similarity_boost: 0.85,
        style: 0.05,
        use_speaker_boost: true
      }
    })
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`ElevenLabs API failed with status ${response.status}: ${errorText}`);
  }

  const audioBlob = await response.blob();
  return audioBlob;
}
