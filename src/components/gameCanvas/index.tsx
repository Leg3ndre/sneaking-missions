import { useEffect, useRef } from "react";
import Field from "@/gameLogic/field";
// import * as CONST from '@/constants/game';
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
  const fieldRef = useRef(new Field());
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

    fieldRef.current.tick();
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
