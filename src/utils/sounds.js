// Realistic Breathing Sound Engine using Web Audio API
// Uses filtered noise shaped to mimic actual human breath sounds

let audioCtx = null;

const getCtx = () => {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  if (audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
};

// Create a large noise buffer (reusable)
let noiseBuffer = null;
const getNoiseBuffer = () => {
  const ctx = getCtx();
  if (noiseBuffer) return noiseBuffer;
  const size = ctx.sampleRate * 10;
  noiseBuffer = ctx.createBuffer(1, size, ctx.sampleRate);
  const data = noiseBuffer.getChannelData(0);
  for (let i = 0; i < size; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  return noiseBuffer;
};

// ─── REALISTIC INHALE (4 seconds) ───
// Breath in = rising filtered noise that grows louder, like air rushing through the nose/mouth
export const playInhaleSound = () => {
  const ctx = getCtx();
  const source = ctx.createBufferSource();
  source.buffer = getNoiseBuffer();

  // Bandpass filter sweeps from low to mid frequencies (nose breathing)
  const bp = ctx.createBiquadFilter();
  bp.type = 'bandpass';
  bp.Q.value = 1.2;
  bp.frequency.setValueAtTime(300, ctx.currentTime);
  bp.frequency.linearRampToValueAtTime(900, ctx.currentTime + 4);

  // Highpass to remove rumble
  const hp = ctx.createBiquadFilter();
  hp.type = 'highpass';
  hp.frequency.value = 150;

  // Volume envelope — ramps up then slightly eases
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0, ctx.currentTime);
  gain.gain.linearRampToValueAtTime(0.55, ctx.currentTime + 0.8);
  gain.gain.linearRampToValueAtTime(0.7, ctx.currentTime + 2);
  gain.gain.linearRampToValueAtTime(0.45, ctx.currentTime + 3.5);
  gain.gain.linearRampToValueAtTime(0.0, ctx.currentTime + 4);

  source.connect(bp);
  bp.connect(hp);
  hp.connect(gain);
  gain.connect(ctx.destination);
  source.start(ctx.currentTime);
  source.stop(ctx.currentTime + 4);
};

// ─── REALISTIC HOLD (7 seconds) ───
// Very faint breath-hold: barely audible low rumble, like holding air in lungs
export const playHoldSound = () => {
  const ctx = getCtx();
  const source = ctx.createBufferSource();
  source.buffer = getNoiseBuffer();

  const lp = ctx.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.value = 200;

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0, ctx.currentTime);
  gain.gain.linearRampToValueAtTime(0.08, ctx.currentTime + 0.5);
  gain.gain.setValueAtTime(0.08, ctx.currentTime + 6);
  gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 7);

  source.connect(lp);
  lp.connect(gain);
  gain.connect(ctx.destination);
  source.start(ctx.currentTime);
  source.stop(ctx.currentTime + 7);
};

// ─── REALISTIC EXHALE (8 seconds) ───
// Breath out = broad filtered noise that starts loud and fades, like a slow sigh
export const playExhaleSound = () => {
  const ctx = getCtx();
  const source = ctx.createBufferSource();
  source.buffer = getNoiseBuffer();

  // Wider bandpass for the "whoosh" of exhale
  const bp = ctx.createBiquadFilter();
  bp.type = 'bandpass';
  bp.Q.value = 0.8;
  bp.frequency.setValueAtTime(1200, ctx.currentTime);
  bp.frequency.linearRampToValueAtTime(400, ctx.currentTime + 8);

  // Slight resonance for realism
  const peak = ctx.createBiquadFilter();
  peak.type = 'peaking';
  peak.frequency.value = 700;
  peak.Q.value = 2;
  peak.gain.value = 4;

  // Volume envelope — strong start, long fade
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0, ctx.currentTime);
  gain.gain.linearRampToValueAtTime(0.65, ctx.currentTime + 0.4);
  gain.gain.linearRampToValueAtTime(0.5, ctx.currentTime + 3);
  gain.gain.linearRampToValueAtTime(0.2, ctx.currentTime + 6);
  gain.gain.linearRampToValueAtTime(0.0, ctx.currentTime + 8);

  source.connect(bp);
  bp.connect(peak);
  peak.connect(gain);
  gain.connect(ctx.destination);
  source.start(ctx.currentTime);
  source.stop(ctx.currentTime + 8);
};

// ─── COMPLETION CHIME ───
export const playChime = () => {
  const ctx = getCtx();
  [523.25, 659.25, 783.99].forEach((freq, i) => {
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.value = freq;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, ctx.currentTime + i * 0.2);
    g.gain.linearRampToValueAtTime(0.2, ctx.currentTime + i * 0.2 + 0.05);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.2 + 2);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(ctx.currentTime + i * 0.2);
    osc.stop(ctx.currentTime + i * 0.2 + 2);
  });
};

// ─── SLEEP AMBIENT SOUNDSCAPE ───
// Layered brown noise (rain-like) + deep drones
let sleepNodes = [];

export const startSleepAmbient = () => {
  stopSleepAmbient();
  const ctx = getCtx();

  // Brown noise — sounds like gentle rain
  const brownBuf = ctx.createBuffer(1, ctx.sampleRate * 12, ctx.sampleRate);
  const brownData = brownBuf.getChannelData(0);
  let last = 0;
  for (let i = 0; i < brownData.length; i++) {
    const w = Math.random() * 2 - 1;
    brownData[i] = (last + 0.02 * w) / 1.02;
    last = brownData[i];
    brownData[i] *= 3.5;
  }
  const rain = ctx.createBufferSource();
  rain.buffer = brownBuf;
  rain.loop = true;
  const rainFilter = ctx.createBiquadFilter();
  rainFilter.type = 'lowpass';
  rainFilter.frequency.value = 500;
  const rainGain = ctx.createGain();
  rainGain.gain.value = 0.25;
  rain.connect(rainFilter);
  rainFilter.connect(rainGain);
  rainGain.connect(ctx.destination);
  rain.start();

  // Deep drone
  const drone = ctx.createOscillator();
  drone.type = 'sine';
  drone.frequency.value = 65;
  const droneGain = ctx.createGain();
  droneGain.gain.value = 0.1;
  drone.connect(droneGain);
  droneGain.connect(ctx.destination);
  drone.start();

  sleepNodes = [
    { source: rain, gain: rainGain },
    { source: drone, gain: droneGain },
  ];
};

export const stopSleepAmbient = () => {
  sleepNodes.forEach(n => { try { n.source.stop(); } catch (e) {} });
  sleepNodes = [];
};

// ─── GONG for muscle transitions ───
export const playGong = () => {
  const ctx = getCtx();
  const osc = ctx.createOscillator();
  osc.type = 'sine';
  osc.frequency.value = 220;
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.25, ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 3.5);
  osc.connect(g);
  g.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + 3.5);
};
