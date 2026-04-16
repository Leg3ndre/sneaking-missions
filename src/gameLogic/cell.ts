import * as CONST from "@/constants/game";
import type MapInfo from "@/gameLogic/mapInfo";

const PHEROMONE_INCREMENT = 0.04 / CONST.FPS;

class Cell {
  private type = 0;
  private x;
  private y;
  private mapInfo;
  pheromone = -100.0;

  constructor(type: number, i: number, j: number, mapInfo: MapInfo) {
    this.type = type;
    this.x = j;
    this.y = i;
    this.mapInfo = mapInfo;
    if (this.type !== 0) this.pheromone = Math.random();
  }

  tick(): void {
    if (this.type !== 0) this.pheromone += PHEROMONE_INCREMENT;
    this.pheromone = Math.min(1.0, this.pheromone);
  }

  draw(ctx: CanvasRenderingContext2D): void {
    const canvasWidth = ctx.canvas.clientWidth;
    const canvasHeight = ctx.canvas.clientHeight;
    const { ltx, lty, size } = this.mapInfo.getRect(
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

    if (process.env.NEXT_PUBLIC_DEBUG === "1") {
      return `rgb(
        ${200 - 200 * this.pheromone},
        255,
        ${255 - 255 * this.pheromone}
      )`;
    }

    return "skyblue";
  }

  consume(): void {
    if (this.type !== 0) this.pheromone = 0.0;
  }
}

export default Cell;
