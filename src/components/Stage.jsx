import styles from '../styles/Stage.module.css';

export default function Stage() {
  return (
    <div className={styles.stageContainer}>
      <div className={styles.stageMain}>
        <div className={styles.curtainLeft} />
        <div className={styles.stageCenter}>
          <span className={styles.stageLabel}>ESCENARIO</span>
          <span className={styles.stageSubLabel}>Teatro · UNA</span>
        </div>
        <div className={styles.curtainRight} />
      </div>
      <div className={styles.apron}>
        <span className={styles.apronArrow}>▼</span>
      </div>
    </div>
  );
}
