import { useEffect, useRef } from "react";
import EnemyList from "@/gameLogic/enemyList";
import Field from "@/gameLogic/field";
import { Map1 } from "@/gameLogic/mapInfo";
import Player from "@/gameLogic/player";
import useAnimateEffect from "@/hooks/animate";
import useKeyboardEffect from "@/hooks/keyboard";
import useMouseEffect from "@/hooks/mouse";
import styles from "./index.module.css";

type Props = {
  width: number;
  height: number;
};

const GameCanvas = ({ width, height }: Props) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mapInfo = new Map1();
  const fieldRef = useRef(new Field(mapInfo));
  const enemiesRef = useRef(new EnemyList(mapInfo));
  const playerRef = useRef(new Player(mapInfo));
  console.log("GameCanvas rendered");

  const _keysPressed = useKeyboardEffect();
  const _mousePressed = useMouseEffect();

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

    ctx.clearRect(0, 0, 640, 480);
    fieldRef.current.draw(ctx);
    enemiesRef.current.draw(ctx);
    playerRef.current.draw(ctx);

    fieldRef.current.tick();
    enemiesRef.current.tick(fieldRef.current);
    playerRef.current.tick();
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
