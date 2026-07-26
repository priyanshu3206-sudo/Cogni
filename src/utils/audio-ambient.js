// Web Audio API Ambient Soundscape Generator

let audioCtx = null;
let osc1 = null;
let osc2 = null;
let filter = null;
let gainNode = null;
let lfo = null;
let lfoGain = null;

export function startAmbientDrone(volume = 0.5) {
  // Safe check if already running
  if (audioCtx) {
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    if (gainNode) {
      gainNode.gain.setValueAtTime(volume * 0.15, audioCtx.currentTime); // keep it soft
    }
    return;
  }

  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AudioContextClass();

    // 1. Oscillators: Harmonic perfect fifth drone (A2 = 110Hz, E3 = 165Hz)
    osc1 = audioCtx.createOscillator();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(110, audioCtx.currentTime); // Base fundamental G/A

    osc2 = audioCtx.createOscillator();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(165.2, audioCtx.currentTime); // Slightly detuned E3 for warmth

    // 2. Filter: Clean off high frequencies for a warm, heavy hum
    filter = audioCtx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(250, audioCtx.currentTime);
    filter.Q.setValueAtTime(1.5, audioCtx.currentTime);

    // 3. LFO: Sweeps filter frequency slowly to create a "breathing" movement
    lfo = audioCtx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(0.08, audioCtx.currentTime); // Very slow cycle (12 seconds)

    lfoGain = audioCtx.createGain();
    lfoGain.gain.setValueAtTime(80, audioCtx.currentTime); // Sweeping range +/- 80Hz

    // 4. Main gain controller
    gainNode = audioCtx.createGain();
    gainNode.gain.setValueAtTime(volume * 0.15, audioCtx.currentTime); // Soft background limit

    // 5. Connections
    // LFO modulate filter frequency
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);

    // Oscillators to Filter
    osc1.connect(filter);
    osc2.connect(filter);

    // Filter to Gain to Destination
    filter.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    // 6. Start
    osc1.start();
    osc2.start();
    lfo.start();

    // Smooth fade-in
    gainNode.gain.setValueAtTime(0, audioCtx.currentTime);
    gainNode.gain.linearRampToValueAtTime(volume * 0.15, audioCtx.currentTime + 2.0);

  } catch (error) {
    console.error("Failed to initialize Web Audio API drone synth: ", error);
  }
}

export function stopAmbientDrone() {
  if (!audioCtx) return;

  try {
    // Smooth fade-out before stopping
    if (gainNode) {
      const currentVal = gainNode.gain.value;
      gainNode.gain.setValueAtTime(currentVal, audioCtx.currentTime);
      gainNode.gain.linearRampToValueAtTime(0, audioCtx.currentTime + 1.0);
    }

    setTimeout(() => {
      if (osc1) osc1.stop();
      if (osc2) osc2.stop();
      if (lfo) lfo.stop();
      if (audioCtx) audioCtx.close();

      audioCtx = null;
      osc1 = null;
      osc2 = null;
      filter = null;
      gainNode = null;
      lfo = null;
      lfoGain = null;
    }, 1100);

  } catch (error) {
    console.error("Error stopping drone synthesizer: ", error);
  }
}

export function setAmbientDroneVolume(volume) {
  if (audioCtx && gainNode) {
    gainNode.gain.linearRampToValueAtTime(volume * 0.15, audioCtx.currentTime + 0.5);
  }
}
