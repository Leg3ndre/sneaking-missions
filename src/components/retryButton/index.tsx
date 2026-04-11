import { useCallback, useEffect } from "react";

const RetryButton = () => {
  console.log("RetryButton rendered");

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === "r") location.reload();
  }, []);

  useEffect(() => {
    console.log("Retry event listened");
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [handleKeyDown]);

  return (
    <button type="button" onClick={() => location.reload()}>
      Retry
    </button>
  );
};

export default RetryButton;
