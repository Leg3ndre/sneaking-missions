import * as CONST from "@/constants/game";

const getRectPositions = (
  x: number,
  y: number,
  canvasWidth: number,
  canvasHeight: number,
) => {
  const size = canvasWidth / CONST.MAP_COL_NUM;
  const padding = Math.max(0.0, canvasHeight - size * CONST.MAP_ROW_NUM) / 2.0;

  return {
    ltx: x * size,
    lty: y * size + padding,
    size: size,
  };
};

export default getRectPositions;
