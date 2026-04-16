import type Enemy from "@/gameLogic/enemy";
import type MapInfo from "@/gameLogic/mapInfo";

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

  generateEnemies(): Enemy[] {
    return [];
  }

  getPlayerInitialState() {
    return { x: 0, y: 0 };
  }
}

export default MapBase;
