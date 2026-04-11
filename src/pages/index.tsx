import GameCanvas from "@/components/gameCanvas";
import GameDesc from "@/components/gameDesc";
import GameVersion from "@/components/gameVersion";
import RetryButton from "@/components/retryButton";
import styles from "./index.module.css";

const canvasWidth = 640;
const canvasHeight = 480;

export default function Home() {
  return (
    <>
      <h1 className={styles.title}>Mr.K Sneaking Messions</h1>
      <GameCanvas width={canvasWidth} height={canvasHeight} />
      <RetryButton />
      <GameDesc />
      <GameVersion />
    </>
  );
}
