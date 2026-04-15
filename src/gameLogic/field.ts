import * as CONST from "@/constants/game";
import Cell from "@/gameLogic/cell";
import type MapInfo from "@/gameLogic/mapInfo";

class Field {
  private cellMat;

  constructor(mapInfo: MapInfo) {
    const map = mapInfo.build();
    this.cellMat = map.map((row, i) =>
      row.map((elem, j) => new Cell(elem, i, j)),
    );
  }

  tick(): void {
    this.cellMat.forEach((row) => {
      row.forEach((cell) => {
        cell.tick();
      });
    });
  }

  draw(ctx: CanvasRenderingContext2D): void {
    this.cellMat.forEach((row) => {
      row.forEach((cell) => {
        cell.draw(ctx);
      });
    });
  }

  getPheromones(x: number, y: number) {
    return this.neighbourhoods().map((dir) => {
      return {
        direction: dir,
        pheromone: this.getPheromone(x + dir.x, y + dir.y),
      };
    });
  }

  private getPheromone(x: number, y: number): number {
    if (x < 0 || x > CONST.MAP_COL_NUM - 1) return -100.0;
    if (y < 0 || y > CONST.MAP_ROW_NUM - 1) return -100.0;

    return this.cellMat[y][x].pheromone;
  }

  consumePheromone(x: number, y: number): void {
    this.cellMat[y][x].consume();
  }

  private neighbourhoods(): { x: number; y: number }[] {
    return [
      { x: -1, y: 0 },
      { x: +1, y: 0 },
      { x: 0, y: -1 },
      { x: 0, y: +1 },
    ];
  }
}

export default Field;
