import type Field from "@/gameLogic/field";
import getRectPositions from "@/utils/getRectPositions";

class Enemy {
  private x;
  private y;

  constructor() {
    this.x = 8;
    this.y = 6;
  }

  tick(_field: Field): void {}

  draw(ctx: CanvasRenderingContext2D): void {
    const canvasWidth = ctx.canvas.clientWidth;
    const canvasHeight = ctx.canvas.clientHeight;
    const { ltx, lty, size } = getRectPositions(
      this.x,
      this.y,
      canvasWidth,
      canvasHeight,
    );
    const scale = 0.6;
    const padding = ((1.0 - scale) * size) / 2.0;

    ctx.fillStyle = this.color();
    ctx.fillRect(ltx + padding, lty + padding, size * scale, size * scale);
  }

  private color() {
    return "red";
  }
}

export default Enemy;
