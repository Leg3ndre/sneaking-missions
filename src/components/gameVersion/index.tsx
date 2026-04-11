import * as CONST from "@/constants/game";
import styles from "./index.module.css";

const GameVersion = () => {
  console.log("GameVersion rendered");

  return (
    <div className={styles.version}>
      <code className={styles.currentVersion}>{CONST.VERSION}</code>
    </div>
  );
};

export default GameVersion;
