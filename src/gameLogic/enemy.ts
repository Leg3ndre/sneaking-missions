import * as CONST from "@/constants/game";
import type Field from "@/gameLogic/field";
import type MapInfo from "@/gameLogic/mapInfo";

class Enemy {
  id: number = 1;
  private x: number;
  private y: number;
  private speed: number;
  private freeze: number;
  private mapInfo: MapInfo;

  constructor(
    id: number,
    x: number,
    y: number,
    speed: number,
    mapInfo: MapInfo,
  ) {
    this.id = id;
    [this.x, this.y, this.speed] = [x, y, speed];
    this.freeze = CONST.FPS / this.speed;
    this.mapInfo = mapInfo;
  }

  tick(field: Field): void {
    this.freeze -= 1;
    if (this.freeze > 0) return;

    this.freeze = CONST.FPS / this.speed;

    field.consumePheromone(this.id, this.x, this.y);

    this.move(field);
  }

  private move(field: Field): void {
    const pheromones = field.getPheromones(this.id, this.x, this.y);
    const maxPheromone = Object.values(pheromones).reduce((max, curr) =>
      curr.pheromone > max.pheromone ? curr : max,
    );
    this.x += maxPheromone.direction.x;
    this.y += maxPheromone.direction.y;
  }

  draw(ctx: CanvasRenderingContext2D): void {
    const { ltx, lty, size } = this.mapInfo.getRect(
      this.x,
      this.y,
      ctx.canvas.clientWidth,
      ctx.canvas.clientHeight,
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
