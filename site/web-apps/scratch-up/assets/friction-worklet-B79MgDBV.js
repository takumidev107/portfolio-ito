// 削る摩擦音を合成する AudioWorklet。主スレッドから gain（音量 0〜1）・tone（帯域の中心 Hz）・
// pan（左右 -1〜1）・grain（粒の多さ 0〜1）を受け取り、帯域を絞ったノイズに細かな「ジャリッ」を混ぜる。
// このファイルは import を持たない（ワークレットとしてそのまま読み込まれる）。
class FrictionProcessor extends AudioWorkletProcessor {
  static get parameterDescriptors() {
    return [
      { name: 'gain', defaultValue: 0, minValue: 0, maxValue: 1, automationRate: 'k-rate' },
      { name: 'tone', defaultValue: 2400, minValue: 200, maxValue: 8000, automationRate: 'k-rate' },
      { name: 'pan', defaultValue: 0, minValue: -1, maxValue: 1, automationRate: 'k-rate' },
      { name: 'grain', defaultValue: 0.5, minValue: 0, maxValue: 1, automationRate: 'k-rate' },
    ];
  }

  constructor() {
    super();
    this.low = 0; this.band = 0; // 状態変数フィルターの内部状態
    this.amp = 0; this.pan = 0; this.click = 0;
  }

  process(_inputs, outputs, params) {
    const out = outputs[0], left = out[0], right = out[1] || out[0];
    const target = params.gain[0], grain = params.grain[0];
    const fc = Math.min(params.tone[0], sampleRate / 6);
    const f = 2 * Math.sin(Math.PI * fc / sampleRate), damping = 0.8;
    const clickChance = (0.0005 + grain * 0.004) * (0.3 + target); // 1サンプルあたりの粒の発生確率
    for (let i = 0; i < left.length; i++) {
      this.amp += (target - this.amp) * 0.0025; // 約10ms で追従（ぷつっと切れない）
      this.pan += (params.pan[0] - this.pan) * 0.001;
      if (Math.random() < clickChance) this.click = 0.6 + Math.random() * 0.8;
      this.click *= 0.985; // 粒は数msで減衰する
      const input = (Math.random() * 2 - 1) * (0.35 + this.click);
      const high = input - this.low - damping * this.band;
      this.band += f * high;
      this.low += f * this.band;
      const y = (this.band * 0.9 + high * 0.25) * this.amp * 0.5;
      const angle = (this.pan + 1) * Math.PI / 4; // 等パワーの定位
      left[i] = y * Math.cos(angle);
      if (right !== left) right[i] = y * Math.sin(angle);
    }
    return true;
  }
}

registerProcessor('friction', FrictionProcessor);
