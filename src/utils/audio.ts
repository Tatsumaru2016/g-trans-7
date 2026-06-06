/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

class SoundManager {
  private ctx: AudioContext | null = null;
  private droneOsc: OscillatorNode | null = null;
  private droneOsc2: OscillatorNode | null = null;
  private filter: BiquadFilterNode | null = null;
  private gainNode: GainNode | null = null;
  private noiseNode: AudioWorkletNode | ScriptProcessorNode | null = null;
  private noiseFilter: BiquadFilterNode | null = null;
  private noiseGain: GainNode | null = null;
  private isMuted: boolean = true;
  private isInitialized: boolean = false;

  constructor() {
    // Lazy initialization on user click
  }

  public init() {
    if (this.isInitialized) return;

    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.isInitialized = true;
      this.isMuted = false;

      // 1. Create a deep space ambient drone
      this.droneOsc = this.ctx.createOscillator();
      this.droneOsc2 = this.ctx.createOscillator();
      this.filter = this.ctx.createBiquadFilter();
      this.gainNode = this.ctx.createGain();

      this.droneOsc.type = "sine";
      this.droneOsc.frequency.setValueAtTime(55, this.ctx.currentTime); // A1 note (deep rumble)

      this.droneOsc2.type = "triangle";
      this.droneOsc2.frequency.setValueAtTime(55.5, this.ctx.currentTime); // Slight detune for chorus effect

      this.filter.type = "lowpass";
      this.filter.Q.setValueAtTime(4, this.ctx.currentTime);
      this.filter.frequency.setValueAtTime(140, this.ctx.currentTime);

      this.gainNode.gain.setValueAtTime(0.18, this.ctx.currentTime);

      this.droneOsc.connect(this.filter);
      this.droneOsc2.connect(this.filter);
      this.filter.connect(this.gainNode);
      this.gainNode.connect(this.ctx.destination);

      this.droneOsc.start();
      this.droneOsc2.start();

      // 2. Create cosmic solar wind noise
      this.createSolarWind();

      // Slow low-frequency lfo to sweeping frequency
      this.applyDroneLFO();
    } catch (e) {
      console.warn("Web Audio API not supported or blocked", e);
    }
  }

  private createSolarWind() {
    if (!this.ctx) return;

    try {
      const bufferSize = 2 * this.ctx.sampleRate;
      const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);

      // Generate pink/white noise
      for (let i = 0; i < bufferSize; i++) {
        output[i] = Math.random() * 2 - 1;
      }

      const noiseSource = this.ctx.createBufferSource();
      noiseSource.buffer = noiseBuffer;
      noiseSource.loop = true;

      this.noiseFilter = this.ctx.createBiquadFilter();
      this.noiseFilter.type = "bandpass";
      this.noiseFilter.Q.setValueAtTime(1.5, this.ctx.currentTime);
      this.noiseFilter.frequency.setValueAtTime(400, this.ctx.currentTime);

      this.noiseGain = this.ctx.createGain();
      this.noiseGain.gain.setValueAtTime(0.015, this.ctx.currentTime);

      noiseSource.connect(this.noiseFilter);
      this.noiseFilter.connect(this.noiseGain);
      this.noiseGain.connect(this.ctx.destination);

      noiseSource.start();
    } catch (e) {
      console.warn("Could not start noise channel", e);
    }
  }

  private applyDroneLFO() {
    if (!this.ctx || !this.filter || !this.noiseFilter) return;

    const tick = () => {
      if (!this.ctx || !this.filter || !this.noiseFilter || this.isMuted) return;

      const time = this.ctx.currentTime;
      // Ambient slow filter sweeps
      const filterFreq = 160 + Math.sin(time * 0.4) * 60;
      const noiseFreq = 600 + Math.cos(time * 0.2) * 350;

      this.filter.frequency.setValueAtTime(filterFreq, time);
      this.noiseFilter.frequency.setValueAtTime(noiseFreq, time);

      requestAnimationFrame(tick);
    };

    tick();
  }

  public playPing(freq: number = 880, velocity: number = 0.1) {
    if (!this.isInitialized || this.isMuted || !this.ctx) return;

    // Create a gorgeous translation synth ping
    const osc = this.ctx.createOscillator();
    const subOsc = this.ctx.createOscillator();
    const pingGain = this.ctx.createGain();
    const pingFilter = this.ctx.createBiquadFilter();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
    // FM slide
    osc.frequency.exponentialRampToValueAtTime(freq * 0.6, this.ctx.currentTime + 1.2);

    subOsc.type = "triangle";
    subOsc.frequency.setValueAtTime(freq * 0.5, this.ctx.currentTime);
    subOsc.frequency.exponentialRampToValueAtTime(freq * 0.3, this.ctx.currentTime + 1.2);

    pingFilter.type = "lowpass";
    pingFilter.frequency.setValueAtTime(2000, this.ctx.currentTime);
    pingFilter.frequency.exponentialRampToValueAtTime(300, this.ctx.currentTime + 1.0);

    pingGain.gain.setValueAtTime(0.0, this.ctx.currentTime);
    pingGain.gain.linearRampToValueAtTime(velocity, this.ctx.currentTime + 0.05);
    pingGain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 1.5);

    osc.connect(pingFilter);
    subOsc.connect(pingFilter);
    pingFilter.connect(pingGain);
    pingGain.connect(this.ctx.destination);

    osc.start();
    subOsc.start();

    osc.stop(this.ctx.currentTime + 1.6);
    subOsc.stop(this.ctx.currentTime + 1.6);
  }

  public setMute(mute: boolean) {
    this.isMuted = mute;
    
    if (this.ctx) {
      if (mute) {
        this.ctx.suspend();
      } else {
        this.ctx.resume();
      }
    }
  }

  public setIntensity(scrollPercent: number) {
    if (!this.ctx || !this.gainNode || !this.noiseGain) return;
    
    const targetDroneGain = 0.15 + (scrollPercent * 0.05);
    const targetNoiseGain = 0.01 + (scrollPercent * 0.015);
    
    this.gainNode.gain.setValueAtTime(targetDroneGain, this.ctx.currentTime);
    this.noiseGain.gain.setValueAtTime(targetNoiseGain, this.ctx.currentTime);
  }

  public getMutedState(): boolean {
    return this.isMuted;
  }

  public getIsInitialized(): boolean {
    return this.isInitialized;
  }
}

export const audio = new SoundManager();
