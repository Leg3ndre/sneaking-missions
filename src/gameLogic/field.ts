import * as CONST from "@/constants/game";
import Cell from "@/gameLogic/cell";

class Field {
  private map: number[][] = [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 1, 1, 0, 1, 1, 1, 0, 0, 1, 0, 0, 0],
    [0, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 0],
    [0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0],
    [0, 0, 1, 1, 1, 1, 1, 0, 1, 1, 0, 0, 1, 0, 0, 1, 0],
    [0, 0, 0, 1, 0, 0, 1, 1, 1, 0, 0, 1, 1, 1, 1, 1, 0],
    [0, 0, 0, 1, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 1, 0],
    [0, 1, 1, 1, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 1, 1, 0],
    [0, 1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 1, 1, 0, 0],
    [0, 1, 1, 1, 1, 1, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  ];

  private cellMat;

  constructor() {
    this.cellMat = this.map.map((row, i) =>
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
    return [
      { dir: { x: -1, y: 0 }, pheromone: this.getPheromone(x - 1, y) },
      { dir: { x: +1, y: 0 }, pheromone: this.getPheromone(x + 1, y) },
      { dir: { x: 0, y: -1 }, pheromone: this.getPheromone(x, y - 1) },
      { dir: { x: 0, y: +1 }, pheromone: this.getPheromone(x, y + 1) },
    ];
  }

  private getPheromone(x: number, y: number): number {
    if (x < 0 || x > CONST.MAP_COL_NUM) return -100.0;
    if (y < 0 || y > CONST.MAP_ROW_NUM) return -100.0;

    return this.cellMat[y][x].pheromone;
  }

  consumePheromone(x: number, y: number): void {
    this.cellMat[y][x].consume();
  }
}

export default Field;
