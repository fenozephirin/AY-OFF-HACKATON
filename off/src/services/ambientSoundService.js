/**
 * Service de sons ambiants générés algorithmiquement via Web Audio API.
 * Aucun fichier audio externe requis.
 */
class AmbientSoundService {
  constructor() {
    this.audioContext = null;
    this.currentNodes = [];
    this.gainNode = null;
    this.isPlaying = false;
    this.currentType = null;
  }

  _initContext() {
    if (!this.audioContext) {
      this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (this.audioContext.state === 'suspended') {
      this.audioContext.resume();
    }
    this.gainNode = this.audioContext.createGain();
    this.gainNode.gain.value = 0.3;
    this.gainNode.connect(this.audioContext.destination);
  }

  _cleanup() {
    this.currentNodes.forEach((node) => {
      try { node.stop?.(); } catch (e) {}
      try { node.disconnect?.(); } catch (e) {}
    });
    this.currentNodes = [];
  }

  /**
   * Bruit blanc : buffer rempli de valeurs aléatoires
   */
  _playWhiteNoise() {
    const ctx = this.audioContext;
    const bufferSize = ctx.sampleRate * 2;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.loop = true;

    // Filtre passe-bas pour adoucir
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 4000;

    source.connect(filter);
    filter.connect(this.gainNode);
    source.start();

    this.currentNodes.push(source, filter);
  }

  /**
   * Pluie : oscillateurs filtrés avec variations aléatoires
   */
  _playRain() {
    const ctx = this.audioContext;

    // Bruit de fond continu (pluie légère)
    const bufferSize = ctx.sampleRate * 2;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.6;
    }

    const noiseSource = ctx.createBufferSource();
    noiseSource.buffer = buffer;
    noiseSource.loop = true;

    const bandpass = ctx.createBiquadFilter();
    bandpass.type = 'bandpass';
    bandpass.frequency.value = 1200;
    bandpass.Q.value = 0.8;

    noiseSource.connect(bandpass);
    bandpass.connect(this.gainNode);
    noiseSource.start();

    // Gouttes d'eau périodiques
    const lfo = ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.value = 0.3;

    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 500;
    lfo.connect(lfoGain);

    const drip = ctx.createBiquadFilter();
    drip.type = 'highpass';
    drip.frequency.value = 2000;
    lfoGain.connect(drip.frequency);

    noiseSource.connect(drip);
    drip.connect(this.gainNode);
    lfo.start();

    this.currentNodes.push(noiseSource, lfo, bandpass, drip, lfoGain);
  }

  /**
   * Forêt : variations organiques de fréquences basses
   */
  _playForest() {
    const ctx = this.audioContext;

    // Vent léger
    const bufferSize = ctx.sampleRate * 3;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.3;
    }

    const windSource = ctx.createBufferSource();
    windSource.buffer = buffer;
    windSource.loop = true;

    const lowpass = ctx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.value = 800;

    windSource.connect(lowpass);
    lowpass.connect(this.gainNode);
    windSource.start();

    // Chant d'oiseau simulé (oscillateur modulé)
    const birdOsc = ctx.createOscillator();
    birdOsc.type = 'sine';
    birdOsc.frequency.value = 1800;

    const birdLfo = ctx.createOscillator();
    birdLfo.type = 'sine';
    birdLfo.frequency.value = 5;
    const birdLfoGain = ctx.createGain();
    birdLfoGain.gain.value = 400;
    birdLfo.connect(birdLfoGain);
    birdLfoGain.connect(birdOsc.frequency);

    const birdGain = ctx.createGain();
    birdGain.gain.value = 0.05;
    birdOsc.connect(birdGain);
    birdGain.connect(this.gainNode);

    birdOsc.start();
    birdLfo.start();

    this.currentNodes.push(windSource, lowpass, birdOsc, birdLfo, birdLfoGain, birdGain);
  }

  /**
   * Café : murmures et bruits de tasses
   */
  _playCafe() {
    const ctx = this.audioContext;

    // Fond de murmures (bruit filtré)
    const bufferSize = ctx.sampleRate * 2;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.4;
    }

    const murmurSource = ctx.createBufferSource();
    murmurSource.buffer = buffer;
    murmurSource.loop = true;

    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 600;
    bp.Q.value = 1.2;

    murmurSource.connect(bp);
    bp.connect(this.gainNode);
    murmurSource.start();

    // Clink de tasses (haute fréquence courte et périodique)
    const clinkOsc = ctx.createOscillator();
    clinkOsc.type = 'triangle';
    clinkOsc.frequency.value = 3200;

    const clinkGain = ctx.createGain();
    clinkGain.gain.value = 0.02;

    const clinkLfo = ctx.createOscillator();
    clinkLfo.type = 'square';
    clinkLfo.frequency.value = 0.15;
    const clinkLfoGain = ctx.createGain();
    clinkLfoGain.gain.value = 0.03;
    clinkLfo.connect(clinkLfoGain);
    clinkLfoGain.connect(clinkGain.gain);

    clinkOsc.connect(clinkGain);
    clinkGain.connect(this.gainNode);
    clinkOsc.start();
    clinkLfo.start();

    this.currentNodes.push(murmurSource, bp, clinkOsc, clinkGain, clinkLfo, clinkLfoGain);
  }

  /**
   * Démarre un son ambiant.
   * @param {'silence'|'blanc'|'pluie'|'foret'|'cafe'} type
   */
  play(type) {
    this.stopAll();
    if (type === 'silence') return;

    this._initContext();
    this.currentType = type;
    this.isPlaying = true;

    switch (type) {
      case 'blanc': this._playWhiteNoise(); break;
      case 'pluie': this._playRain(); break;
      case 'foret': this._playForest(); break;
      case 'cafe': this._playCafe(); break;
      default: break;
    }
  }

  /**
   * Arrête tous les sons ambiants.
   */
  stopAll() {
    this._cleanup();
    this.isPlaying = false;
    this.currentType = null;
  }

  /**
   * Change le volume (0 → 1).
   */
  setVolume(vol) {
    if (this.gainNode) {
      this.gainNode.gain.value = Math.max(0, Math.min(1, vol));
    }
  }
}

const ambientSoundService = new AmbientSoundService();
export default ambientSoundService;
