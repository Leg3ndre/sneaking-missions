import { useCallback, useEffect, useRef } from "react";

export type MouseState = {
  isDragging: boolean;
  x: number;
  y: number;
  wheel: number;
};

const useMouseEffect = () => {
  const mouseState = useRef<MouseState>({
    isDragging: false,
    x: 0,
    y: 0,
    wheel: 0,
  });
  const wheelEventEndTimeout = useRef<ReturnType<typeof setTimeout>>(undefined);

  const handleMouseDown = useCallback((e: MouseEvent) => {
    mouseState.current.isDragging = true;
    mouseState.current.x = e.clientX;
    mouseState.current.y = e.clientY;
  }, []);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    mouseState.current.x = e.clientX;
    mouseState.current.y = e.clientY;
  }, []);

  const handleMouseUp = useCallback((_e: MouseEvent) => {
    mouseState.current.isDragging = false;
  }, []);

  const handleMouseWheel = useCallback((e: WheelEvent) => {
    mouseState.current.wheel = e.deltaY;

    clearTimeout(wheelEventEndTimeout.current);
    wheelEventEndTimeout.current = setTimeout(() => {
      mouseState.current.wheel = 0;
    }, 50);
  }, []);

  useEffect(() => {
    console.log("Mouse event listened");
    document.addEventListener("mousedown", handleMouseDown);
    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
    document.addEventListener("wheel", handleMouseWheel);

    return () => {
      document.removeEventListener("mousedown", handleMouseDown);
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
      document.addEventListener("wheel", handleMouseWheel);
    };
  }, [handleMouseUp, handleMouseDown, handleMouseMove, handleMouseWheel]);

  return mouseState.current;
};

export default useMouseEffect;
