import * as CONST from "@/constants/game";
import type MapInfo from "@/gameLogic/mapInfo";

class Player {
  private x: number = 0;
  private y: number = 0;
  private speed: number = 0.0;
  private freeze: number = 0;
  private image: HTMLImageElement | undefined;
  private mapInfo: MapInfo | undefined;

  load(mapInfo: MapInfo) {
    this.mapInfo = mapInfo;
    const initialPos = this.mapInfo.getPlayerInitialState();
    [this.x, this.y, this.speed] = [
      initialPos.x,
      initialPos.y,
      initialPos.speed,
    ];
    this.freeze = 0;
    this.image = new Image();
    this.image.src = "./player.png";
  }

  tick(keysPressed: { [key: string]: boolean }): void {
    if (!this.mapInfo) return;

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
    if (!(this.mapInfo && this.image)) return;

    const { ltx, lty, size } = this.mapInfo.getRect(
      this.x,
      this.y,
      ctx.canvas.clientWidth,
      ctx.canvas.clientHeight,
    );
    const [imageWidth, imageHeight] = [this.image.width, this.image.height];
    const scale = size / imageHeight;
    const xPadding = (size - imageWidth * scale) / 2.0;

    ctx.drawImage(
      this.image,
      ltx + xPadding,
      lty,
      imageWidth * scale,
      imageHeight * scale,
    );
  }
}

export default Player;
