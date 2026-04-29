import type Enemy from "@/gameLogic/enemy";

export default interface MapInfo {
  rowNum: number;
  colNum: number;
  build: () => number[][];
  getRect: (
    x: number,
    y: number,
    width: number,
    height: number,
  ) => {
    ltx: number;
    lty: number;
    size: number;
  };
  generateEnemies: () => Enemy[];
  getEnemiesInfo: () => { count: number };
  getPlayerInitialState: () => { x: number; y: number; speed: number };
  validate: (x: number, y: number) => boolean;
}

import MapDemo from "@/gameLogic/maps/mapDemo";

export { MapDemo };
