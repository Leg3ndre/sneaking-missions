import { useCallback, useEffect, useRef } from "react";
import * as CONST from "@/constants/game";

const useAnimateEffect = (callback: () => void) => {
  const frameIdRef = useRef(0);
  const prevTime = useRef(0);

  const tick = useCallback(
    function self() {
      frameIdRef.current = requestAnimationFrame(self);

      const currentTime = Date.now();
      if (currentTime - prevTime.current + 1.0 < 1000.0 / CONST.FPS) return;

      prevTime.current = currentTime;
      callback();
    },
    [callback],
  );

  useEffect(() => {
    console.log("Animation started");
    frameIdRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameIdRef.current);
  }, [tick]);
};

export default useAnimateEffect;
