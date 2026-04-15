import type Enemy from "@/gameLogic/enemy";
import type Field from "@/gameLogic/field";
import type MapInfo from "@/gameLogic/mapInfo";

class EnemyList {
  private list: Enemy[];

  constructor(mapInfo: MapInfo) {
    this.list = mapInfo.generateEnemies();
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
