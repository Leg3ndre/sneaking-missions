import styles from "./index.module.css";

const GameDesc = () => {
  console.log("GameDesc rendered");

  return (
    <div className={styles.desc}>
      <p className={styles.abstract}></p>
      <ul className={styles.playManual}>
        <li>
          操作方法
          <ul>
            <li>→ or D: 右へ移動</li>
            <li>← or A: 左へ移動</li>
            <li>↑ or W: 弾を発射</li>
            <li>R: リトライ</li>
          </ul>
        </li>
      </ul>
    </div>
  );
};

export default GameDesc;
