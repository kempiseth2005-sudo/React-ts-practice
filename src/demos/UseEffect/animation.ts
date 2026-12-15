export class FadeAnimation {
  private node: HTMLElement;
  private duration = 0;
  private startTime = 0;
  private frameId: number | null = null;

  constructor(node: HTMLElement) {
    this.node = node;
  }

  start(duration: number): void {
    this.duration = duration;
    if (duration === 0) {
      this.onProgress(1);
      return;
    }
    this.onProgress(0);
    this.startTime = performance.now();
    this.frameId = requestAnimationFrame(() => this.onFrame());
  }

  private onFrame(): void {
    const progress = Math.min(
      (performance.now() - this.startTime) / this.duration,
      1,
    );
    this.onProgress(progress);
    if (progress < 1) {
      this.frameId = requestAnimationFrame(() => this.onFrame());
    }
  }

  private onProgress(progress: number): void {
    this.node.style.opacity = String(progress);
  }

  stop(): void {
    if (this.frameId !== null) {
      cancelAnimationFrame(this.frameId);
      this.frameId = null;
    }
  }
}
