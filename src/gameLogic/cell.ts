import * as CONST from "@/constants/game";

class Cell {
  private type = 0;
  private x;
  private y;

  constructor(type: number, i: number, j: number) {
    this.type = type;
    this.x = j;
    this.y = i;
  }

  draw(ctx: CanvasRenderingContext2D): void {
    const canvasWidth = ctx.canvas.clientWidth;
    const canvasHeight = ctx.canvas.clientHeight;
    const size = canvasWidth / CONST.MAP_COL_NUM;
    const padding =
      Math.max(0.0, canvasHeight - size * CONST.MAP_ROW_NUM) / 2.0;

    ctx.fillStyle = this.color();
    ctx.fillRect(
      this.x * size,
      this.y * size + padding,
      (this.x + 1) * size + 1,
      (this.y + 1) * size + 1 + padding,
    );
  }

  private color() {
    return this.type === 0 ? "black" : "white";
  }
}

export default Cell;
