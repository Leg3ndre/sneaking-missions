import { useCallback, useEffect, useRef } from "react";

const useKeyboardEffect = () => {
  const keysPressed = useRef<{ [index: string]: boolean }>({});

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    keysPressed.current[e.key] = true;
  }, []);

  const handleKeyUp = useCallback((e: KeyboardEvent) => {
    delete keysPressed.current[e.key];
  }, []);

  useEffect(() => {
    console.log("Keyboard event listened");
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("keyup", handleKeyUp);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("keyup", handleKeyUp);
    };
  }, [handleKeyUp, handleKeyDown]);

  return keysPressed.current;
};

export default useKeyboardEffect;
