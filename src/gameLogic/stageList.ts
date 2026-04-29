import type MapInfo from "@/gameLogic/mapInfo";
import { MapDemo } from "@/gameLogic/mapInfo";

class StageList {
  private list: MapInfo[];
  private loadedFlag = false;

  constructor() {
    this.list = [new MapDemo()];
  }

  getMapInfo(): MapInfo {
    return this.list[0];
  }

  loaded(): boolean {
    const res = this.loadedFlag;
    this.loadedFlag = true;
    return res;
  }
}

export default StageList;
