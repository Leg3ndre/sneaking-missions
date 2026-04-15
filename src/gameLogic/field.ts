import Cell from "@/gameLogic/cell";
import type MapInfo from "@/gameLogic/mapInfo";

class Field {
  private mapInfo;
  private cellMat;

  constructor(mapInfo: MapInfo) {
    this.mapInfo = mapInfo;
    this.cellMat = this.mapInfo
      .build()
      .map((row, i) => row.map((val, j) => new Cell(val, i, j, this.mapInfo)));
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
    if (x < 0 || x > this.mapInfo.colNum - 1) return -100.0;
    if (y < 0 || y > this.mapInfo.rowNum - 1) return -100.0;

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
