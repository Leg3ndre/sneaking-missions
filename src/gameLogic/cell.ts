import * as CONST from "@/constants/game";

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
    const size = canvasWidth / CONST.MAP_COL_NUM;
    const padding =
      Math.max(0.0, canvasHeight - size * CONST.MAP_ROW_NUM) / 2.0;

    ctx.fillStyle = this.color();
    ctx.fillRect(
      this.x * size,
      this.y * size + padding,
      (this.x + 1) * size + 1,
      (this.y + 1) * size + 1 + padding,
    );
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
