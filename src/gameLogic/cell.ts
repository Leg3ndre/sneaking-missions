import * as CONST from "@/constants/game";
import getRectPositions from "@/utils/getRectPositions";

class Cell {
  private type = 0;
  private x;
  private y;
  pheromone = -100.0;

  constructor(type: number, i: number, j: number) {
    this.type = type;
    this.x = j;
    this.y = i;
    if (this.type === 1) this.pheromone = 0.0;
  }

  tick(): void {
    this.pheromone += 0.2 / CONST.FPS;
    this.pheromone = Math.min(1.0, this.pheromone);
  }

  draw(ctx: CanvasRenderingContext2D): void {
    const canvasWidth = ctx.canvas.clientWidth;
    const canvasHeight = ctx.canvas.clientHeight;
    const { ltx, lty, size } = getRectPositions(
      this.x,
      this.y,
      canvasWidth,
      canvasHeight,
    );

    ctx.fillStyle = this.color();
    ctx.fillRect(ltx, lty, size, size);
  }

  private color() {
    if (this.type === 0) return "black";
    return `rgb(
      ${255 - 255 * this.pheromone},
      255,
      ${255 - 255 * this.pheromone}
    )`;
  }
}

export default Cell;
