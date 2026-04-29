import type MapInfo from "@/gameLogic/mapInfo";
import type { EnemyInitialInfo } from "../enemyList";

class MapBase implements MapInfo {
  rowNum = 0;
  colNum = 0;

  build(): number[][] {
    return [[]];
  }

  getRect(x: number, y: number, canvasWidth: number, canvasHeight: number) {
    const size = canvasWidth / this.colNum;
    const padding = Math.max(0.0, canvasHeight - size * this.rowNum) / 2.0;

    return {
      ltx: x * size,
      lty: y * size + padding,
      size: size,
    };
  }

  getEnemiesInfo(): { data: EnemyInitialInfo[]; count: number } {
    return { data: [], count: 0 };
  }

  getPlayerInitialState() {
    return { x: 0, y: 0, speed: 0.0 };
  }

  validate(x: number, y: number): boolean {
    if (x < 0 || x > this.colNum - 1) return false;
    if (y < 0 || y > this.rowNum - 1) return false;

    const map = this.build();
    return map[y][x] === 1;
  }
}

export default MapBase;
