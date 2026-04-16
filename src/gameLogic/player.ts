import type MapInfo from "./mapInfo";

class Player {
  private x;
  private y;
  private mapInfo;

  constructor(mapInfo: MapInfo) {
    this.mapInfo = mapInfo;
    const initialPos = this.mapInfo.getPlayerInitialState();
    this.x = initialPos.x;
    this.y = initialPos.y;
  }

  tick(): void {}

  draw(ctx: CanvasRenderingContext2D): void {
    const { ltx, lty, size } = this.mapInfo.getRect(
      this.x,
      this.y,
      ctx.canvas.clientWidth,
      ctx.canvas.clientHeight,
    );
    const scale = 0.6;
    const padding = ((1.0 - scale) * size) / 2.0;

    ctx.fillStyle = this.color();
    ctx.fillRect(ltx + padding, lty + padding, size * scale, size * scale);
  }

  private color() {
    return "yellow";
  }
}

export default Player;
