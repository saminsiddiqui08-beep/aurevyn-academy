type Mote = { x: number; y: number; r: number; vx: number; vy: number; phase: number };

const BEAMS = [
  { x: 0.18, width: 0.09, alpha: 0.5 },
  { x: 0.34, width: 0.05, alpha: 0.35 },
  { x: 0.52, width: 0.11, alpha: 0.42 },
  { x: 0.7, width: 0.06, alpha: 0.3 },
];

const LAMPS = [
  { x: 0.08, y: 0.42, r: 0.1 },
  { x: 0.33, y: 0.56, r: 0.07 },
  { x: 0.62, y: 0.5, r: 0.09 },
  { x: 0.86, y: 0.44, r: 0.11 },
  { x: 0.5, y: 0.78, r: 0.14 },
];

export class LightLayer {
  private ctx: CanvasRenderingContext2D;
  private motes: Mote[] = [];
  private beamSprite: HTMLCanvasElement;
  private glowSprite: HTMLCanvasElement;
  private width = 1;
  private height = 1;
  private dpr = 1;
  private angle = -0.42;
  pointer = { x: -9999, y: -9999, active: false };
  evening = 0;

  constructor(
    private canvas: HTMLCanvasElement,
    private dprCap: number,
    count: number,
  ) {
    this.ctx = canvas.getContext("2d", { alpha: true })!;
    this.beamSprite = document.createElement("canvas");
    this.glowSprite = document.createElement("canvas");
    this.makeGlow();
    this.resize();
    for (let i = 0; i < count; i += 1) {
      this.motes.push({
        x: Math.random(),
        y: Math.random(),
        r: 0.6 + Math.random() * 1.6,
        vx: (Math.random() - 0.3) * 0.006,
        vy: (Math.random() - 0.6) * 0.004,
        phase: Math.random() * Math.PI * 2,
      });
    }
  }

  private makeGlow() {
    const size = 256;
    this.glowSprite.width = size;
    this.glowSprite.height = size;
    const g = this.glowSprite.getContext("2d")!;
    const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    grad.addColorStop(0, "rgba(255, 196, 120, 0.85)");
    grad.addColorStop(0.35, "rgba(240, 160, 80, 0.32)");
    grad.addColorStop(1, "rgba(240, 160, 80, 0)");
    g.fillStyle = grad;
    g.fillRect(0, 0, size, size);
  }

  private makeBeams() {
    const w = Math.round(this.width / 2);
    const h = Math.round(this.height / 2);
    this.beamSprite.width = w;
    this.beamSprite.height = h;
    const g = this.beamSprite.getContext("2d")!;
    g.clearRect(0, 0, w, h);
    g.save();
    g.translate(0, -h * 0.1);
    g.rotate(this.angle * 0.35);
    for (const beam of BEAMS) {
      const bx = beam.x * w * 1.3;
      const bw = beam.width * w;
      const grad = g.createLinearGradient(0, 0, 0, h * 1.3);
      grad.addColorStop(0, `rgba(255, 236, 196, ${beam.alpha})`);
      grad.addColorStop(0.6, `rgba(255, 226, 170, ${beam.alpha * 0.35})`);
      grad.addColorStop(1, "rgba(255, 226, 170, 0)");
      g.fillStyle = grad;
      g.filter = "blur(18px)";
      g.beginPath();
      g.moveTo(bx, -20);
      g.lineTo(bx + bw, -20);
      g.lineTo(bx + bw * 1.8, h * 1.3);
      g.lineTo(bx + bw * 0.4, h * 1.3);
      g.closePath();
      g.fill();
    }
    g.restore();
  }

  resize() {
    const rect = this.canvas.getBoundingClientRect();
    this.dpr = Math.min(window.devicePixelRatio || 1, this.dprCap);
    this.width = Math.max(1, rect.width);
    this.height = Math.max(1, rect.height);
    this.canvas.width = Math.round(this.width * this.dpr);
    this.canvas.height = Math.round(this.height * this.dpr);
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    this.makeBeams();
  }

  private beamStrength(x: number, y: number): number {
    let best = 0;
    for (const beam of BEAMS) {
      const cx = beam.x * 1.3 + y * 0.32 - 0.05;
      const half = beam.width * (0.6 + y * 0.8);
      const d = Math.abs(x - cx);
      if (d < half) best = Math.max(best, (1 - d / half) * beam.alpha * 2);
    }
    return Math.min(1, best);
  }

  render(time: number, dt: number) {
    const ctx = this.ctx;
    const w = this.width;
    const h = this.height;
    const morning = 1 - this.evening;
    ctx.clearRect(0, 0, w, h);

    if (morning > 0.01) {
      ctx.globalAlpha = morning * (0.55 + 0.12 * Math.sin(time * 0.35));
      ctx.drawImage(this.beamSprite, 0, 0, w, h);
    }

    if (this.evening > 0.01) {
      for (const [index, lamp] of LAMPS.entries()) {
        const pulse = 0.78 + 0.22 * Math.sin(time * 0.8 + index * 1.7);
        const size = lamp.r * Math.max(w, h) * 2;
        ctx.globalAlpha = this.evening * 0.55 * pulse;
        ctx.drawImage(this.glowSprite, lamp.x * w - size / 2, lamp.y * h - size / 2, size, size);
      }
      if (this.pointer.active) {
        const size = Math.min(w, h) * 0.7;
        ctx.globalAlpha = this.evening * 0.38;
        ctx.drawImage(
          this.glowSprite,
          this.pointer.x - size / 2,
          this.pointer.y - size / 2,
          size,
          size,
        );
      }
    }

    for (const mote of this.motes) {
      mote.x += mote.vx * dt + Math.sin(time * 0.3 + mote.phase) * 0.0004;
      mote.y += mote.vy * dt;
      if (mote.x > 1.05) mote.x = -0.05;
      if (mote.x < -0.05) mote.x = 1.05;
      if (mote.y < -0.05) mote.y = 1.05;
      if (mote.y > 1.05) mote.y = -0.05;
      const light = morning * this.beamStrength(mote.x, mote.y) + this.evening * 0.25;
      const twinkle = 0.55 + 0.45 * Math.sin(time * 1.4 + mote.phase);
      ctx.globalAlpha = Math.min(1, 0.12 + light * 0.85) * twinkle;
      ctx.fillStyle = this.evening > 0.5 ? "#ffd49a" : "#fff6e2";
      ctx.beginPath();
      ctx.arc(mote.x * w, mote.y * h, mote.r * (1 + light * 0.6), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
}
