import type { EnemyInitialInfo } from "./enemyList";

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
  getEnemiesInfo: () => { data: EnemyInitialInfo[]; count: number };
  getPlayerInitialState: () => { x: number; y: number; speed: number };
  validate: (x: number, y: number) => boolean;
}

import MapDemo from "@/gameLogic/maps/mapDemo";

export { MapDemo };
