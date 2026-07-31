// Web Audio API ambient noise & rain sound generator for Focus Sessions

export type SoundType = "rain" | "pink" | "brown" | "wind";

class FocusSoundEngine {
  private ctx: AudioContext | null = null;
  private sourceNode: AudioBufferSourceNode | null = null;
  private filterNode: BiquadFilterNode | null = null;
  private gainNode: GainNode | null = null;
  private isPlaying: boolean = false;
  private currentType: SoundType = "rain";
  private volume: number = 0.5;

  private initCtx() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }

  private generateNoiseBuffer(type: SoundType, durationSec = 5): AudioBuffer | null {
    if (!this.ctx) return null;
    const sampleRate = this.ctx.sampleRate;
    const bufferSize = sampleRate * durationSec;
    const buffer = this.ctx.createBuffer(1, bufferSize, sampleRate);
    const data = buffer.getChannelData(0);

    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    let lastOut = 0;

    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;

      if (type === "pink" || type === "rain") {
        // Paul Kellet's filter method for pink noise
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        let pink = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362;
        b6 = white * 0.115926;
        pink *= 0.11; // scale

        if (type === "rain") {
          // Add subtle random rain patter amplitude modulation
          const p = Math.random();
          const patter = p > 0.995 ? (Math.random() * 0.4 + 0.6) : 1;
          data[i] = pink * patter;
        } else {
          data[i] = pink;
        }
      } else if (type === "brown") {
        // Brown noise (1/f^2)
        lastOut = (lastOut + 0.02 * white) / 1.02;
        data[i] = lastOut * 3.5;
      } else if (type === "wind") {
        // Wind modulation using sine waves over pinkish noise
        const t = i / sampleRate;
        const windMod = 0.5 + 0.5 * Math.sin(2 * Math.PI * 0.1 * t + Math.sin(2 * Math.PI * 0.03 * t));
        lastOut = (lastOut + 0.03 * white) / 1.03;
        data[i] = lastOut * 2.5 * (0.4 + 0.6 * windMod);
      }
    }

    return buffer;
  }

  public start(type: SoundType = "rain", volume: number = 0.5) {
    this.initCtx();
    if (!this.ctx) return;

    this.stop();

    this.currentType = type;
    this.volume = volume;

    const buffer = this.generateNoiseBuffer(type, 10);
    if (!buffer) return;

    this.sourceNode = this.ctx.createBufferSource();
    this.sourceNode.buffer = buffer;
    this.sourceNode.loop = true;

    // Filter setup for realistic acoustic warmth
    this.filterNode = this.ctx.createBiquadFilter();
    if (type === "rain") {
      this.filterNode.type = "lowpass";
      this.filterNode.frequency.setValueAtTime(1000, this.ctx.currentTime);
    } else if (type === "brown") {
      this.filterNode.type = "lowpass";
      this.filterNode.frequency.setValueAtTime(400, this.ctx.currentTime);
    } else if (type === "pink") {
      this.filterNode.type = "lowpass";
      this.filterNode.frequency.setValueAtTime(1200, this.ctx.currentTime);
    } else if (type === "wind") {
      this.filterNode.type = "bandpass";
      this.filterNode.frequency.setValueAtTime(500, this.ctx.currentTime);
      this.filterNode.Q.setValueAtTime(1.5, this.ctx.currentTime);
    }

    this.gainNode = this.ctx.createGain();
    this.gainNode.gain.setValueAtTime(volume * 0.25, this.ctx.currentTime); // Comfort scale

    // Connect nodes
    this.sourceNode.connect(this.filterNode);
    this.filterNode.connect(this.gainNode);
    this.gainNode.connect(this.ctx.destination);

    this.sourceNode.start();
    this.isPlaying = true;
  }

  public stop() {
    if (this.sourceNode) {
      try {
        this.sourceNode.stop();
        this.sourceNode.disconnect();
      } catch (e) {
        // Safe catch
      }
      this.sourceNode = null;
    }
    this.isPlaying = false;
  }

  public setVolume(vol: number) {
    this.volume = vol;
    if (this.gainNode && this.ctx) {
      this.gainNode.gain.setValueAtTime(vol * 0.25, this.ctx.currentTime);
    }
  }

  public setSoundType(type: SoundType) {
    if (this.isPlaying) {
      this.start(type, this.volume);
    } else {
      this.currentType = type;
    }
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }

  public getCurrentType(): SoundType {
    return this.currentType;
  }
}

export const focusSoundEngine = new FocusSoundEngine();
