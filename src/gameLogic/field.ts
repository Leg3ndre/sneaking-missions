import Cell from "@/gameLogic/cell";
import type MapInfo from "@/gameLogic/mapInfo";

class Field {
  private mapInfo: MapInfo | undefined;
  private cellMat: Cell[][] = [[]];

  load(mapInfo: MapInfo) {
    this.mapInfo = mapInfo;
    this.cellMat = this.mapInfo
      .build()
      .map((row, i) => row.map((val, j) => new Cell(val, i, j, mapInfo)));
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

  getPheromones(enemyId: number, x: number, y: number) {
    return this.neighbourhoods().map((dir) => {
      return {
        direction: dir,
        pheromone: this.getPheromone(enemyId, x + dir.x, y + dir.y),
      };
    });
  }

  private getPheromone(enemyId: number, x: number, y: number): number {
    if (!this.mapInfo) return 0.0;

    if (x < 0 || x > this.mapInfo.colNum - 1) return -100.0;
    if (y < 0 || y > this.mapInfo.rowNum - 1) return -100.0;

    return this.cellMat[y][x].pheromone.get(enemyId) ?? 0.0;
  }

  consumePheromone(enemyId: number, x: number, y: number): void {
    this.cellMat[y][x].consume(enemyId);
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
