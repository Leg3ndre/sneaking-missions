import * as CONST from "@/constants/game";
import type MapInfo from "@/gameLogic/mapInfo";

class Player {
  private x: number;
  private y: number;
  private speed: number;
  private freeze: number;
  private mapInfo: MapInfo;

  constructor(mapInfo: MapInfo) {
    this.mapInfo = mapInfo;
    const initialPos = this.mapInfo.getPlayerInitialState();
    [this.x, this.y, this.speed] = [
      initialPos.x,
      initialPos.y,
      initialPos.speed,
    ];
    this.freeze = 0;
  }

  tick(keysPressed: { [key: string]: boolean }): void {
    this.freeze -= 1;
    if (this.freeze > 0) return;

    const [nextX, nextY] = this.getNextPosition(keysPressed);
    if (this.mapInfo.validate(nextX, nextY)) {
      if (this.x !== nextX || this.y !== nextY)
        this.freeze = CONST.FPS / this.speed;
      this.x = nextX;
      this.y = nextY;
    }
  }

  private getNextPosition(keysPressed: { [key: string]: boolean }) {
    if (keysPressed.a || keysPressed.ArrowLeft) return [this.x - 1, this.y];
    if (keysPressed.d || keysPressed.ArrowRight) return [this.x + 1, this.y];
    if (keysPressed.w || keysPressed.ArrowUp) return [this.x, this.y - 1];
    if (keysPressed.s || keysPressed.ArrowDown) return [this.x, this.y + 1];

    return [this.x, this.y];
  }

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
