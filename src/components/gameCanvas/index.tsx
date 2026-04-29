import { useEffect, useRef } from "react";
import EnemyList from "@/gameLogic/enemyList";
import Field from "@/gameLogic/field";
import Player from "@/gameLogic/player";
import StageList from "@/gameLogic/stageList";
import useAnimateEffect from "@/hooks/animate";
import useKeyboardEffect from "@/hooks/keyboard";
import styles from "./index.module.css";

type Props = {
  width: number;
  height: number;
};

const GameCanvas = ({ width, height }: Props) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stagesRef = useRef(new StageList());
  const fieldRef = useRef(new Field());
  const enemiesRef = useRef(new EnemyList());
  const playerRef = useRef(new Player());
  console.log("GameCanvas rendered");

  const keysPressedRef = useKeyboardEffect();

  useEffect(() => {
    console.log("Renderer created");
  }, []);

  useEffect(() => {
    console.log("Scroll event prevented");
    // 上下キーでスクロールが発生しないように
    document.body.addEventListener("keydown", (e) => e.preventDefault());
    document.body.addEventListener("wheel", (e) => e.preventDefault(), {
      passive: false,
    });
  }, []);

  const animateCallback = () => {
    const ctx = canvasRef.current?.getContext("2d");
    if (ctx == null) {
      console.log("Cannot find canvas context!!");
      return;
    }

    if (!stagesRef.current.loaded()) {
      fieldRef.current.load(stagesRef.current.getMapInfo());
      enemiesRef.current.load(stagesRef.current.getMapInfo());
      playerRef.current.load(stagesRef.current.getMapInfo());
    }

    ctx.clearRect(0, 0, 640, 480);
    fieldRef.current.draw(ctx);
    enemiesRef.current.draw(ctx);
    playerRef.current?.draw(ctx);

    fieldRef.current.tick();
    enemiesRef.current.tick(fieldRef.current);
    playerRef.current?.tick(keysPressedRef.current);
  };

  useAnimateEffect(animateCallback);

  return (
    <div className={styles.gameContainer}>
      <canvas
        id="game"
        width={width}
        height={height}
        className={styles.gameCanvas}
        ref={canvasRef}
      />
    </div>
  );
};

export default GameCanvas;
