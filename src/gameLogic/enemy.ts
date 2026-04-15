import * as CONST from "@/constants/game";
import type Field from "@/gameLogic/field";
import type MapInfo from "@/gameLogic/mapInfo";

const MOVE_INTERVAL = CONST.FPS / 4.0;

class Enemy {
  private x;
  private y;
  private freeze;
  private mapInfo;

  constructor(x: number, y: number, mapInfo: MapInfo) {
    this.x = x;
    this.y = y;
    this.freeze = MOVE_INTERVAL;
    this.mapInfo = mapInfo;
  }

  tick(field: Field): void {
    this.freeze -= 1;
    if (this.freeze > 0) return;

    this.freeze = MOVE_INTERVAL;

    field.consumePheromone(this.x, this.y);

    const pheromones = field.getPheromones(this.x, this.y);
    const maxPheromone = Object.values(pheromones).reduce((max, curr) =>
      curr.pheromone > max.pheromone ? curr : max,
    );
    this.x += maxPheromone.direction.x;
    this.y += maxPheromone.direction.y;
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
