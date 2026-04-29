import Enemy from "@/gameLogic/enemy";
import type Field from "@/gameLogic/field";
import type MapInfo from "@/gameLogic/mapInfo";

export type EnemyInitialInfo = {
  x: number;
  y: number;
  speed: number;
};

class EnemyList {
  private list: Enemy[];

  constructor(mapInfo: MapInfo) {
    const enemiesInfo = mapInfo.getEnemiesInfo();
    this.list = enemiesInfo.data.map(
      (e, i) => new Enemy(i + 1, e.x, e.y, e.speed, mapInfo),
    );
  }

  tick(field: Field): void {
    this.list.forEach((enemy) => {
      enemy.tick(field);
    });
  }

  draw(ctx: CanvasRenderingContext2D): void {
    this.list.forEach((enemy) => {
      enemy.draw(ctx);
    });
  }
}

export default EnemyList;
