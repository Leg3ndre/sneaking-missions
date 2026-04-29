import * as CONST from "@/constants/game";
import type MapInfo from "@/gameLogic/mapInfo";

class Cell {
  private type = 0;
  private x;
  private y;
  private mapInfo;
  pheromone = new Map<number, number>();

  constructor(type: number, i: number, j: number, mapInfo: MapInfo) {
    this.type = type;
    this.x = j;
    this.y = i;
    this.mapInfo = mapInfo;
    this.initializePheromes();
  }

  private initializePheromes(): void {
    const enemiesInfo = this.mapInfo.getEnemiesInfo();
    const enemyIds = Array.from({ length: enemiesInfo.count }, (_, i) => i + 1);
    enemyIds.forEach((enemyId) => {
      this.pheromone.set(enemyId, this.type !== 0 ? Math.random() : -100.0);
    });
  }

  tick(): void {
    this.pheromone.forEach((val, key) => {
      const newVal = this.type !== 0 ? val + CONST.PHEROMONE_INCREMENT : val;
      this.pheromone.set(key, Math.min(1.0, newVal));
    });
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
    console.log("color", this.color());
    ctx.fillRect(ltx, lty, size, size);
  }

  private color() {
    if (this.type === 0) return "black";

    if (process.env.NEXT_PUBLIC_DEBUG === "1") {
      return `rgb(
        ${55 + 200 * (this.pheromone.get(2) ?? 0.0)},
        ${55 + 200 * (this.pheromone.get(1) ?? 0.0)},
        ${55 + 200 * (this.pheromone.get(3) ?? 0.0)}
      )`;
    }

    return "skyblue";
  }

  consume(enemyId: number): void {
    if (this.type !== 0) this.pheromone.set(enemyId, 0.0);
  }
}

export default Cell;
