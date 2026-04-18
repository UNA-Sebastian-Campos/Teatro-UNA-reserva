import SeatSection from './SeatSection';
import Stage from './Stage';
import styles from '../styles/SeatMap.module.css';
import { SECTION_DEFS } from '../utils/seatUtils';

export default function SeatMap({ seats, suggestedIds, onSeatClick }) {
  return (
    <div className={styles.auditorium}>
      <Stage />

      <div className={styles.mainFloor}>
        <div className={`${styles.sectionWrapper} ${styles.lateralLeft}`}>
          <SeatSection
            seats={seats}
            suggestedIds={suggestedIds}
            sectionDef={SECTION_DEFS.LATERAL_LEFT}
            onSeatClick={onSeatClick}
            seatSize="sm"
          />
        </div>

        <SeatSection
          seats={seats}
          suggestedIds={suggestedIds}
          sectionDef={SECTION_DEFS.ORCHESTRA}
          onSeatClick={onSeatClick}
          seatSize="md"
        />

        <div className={`${styles.sectionWrapper} ${styles.lateralRight}`}>
          <SeatSection
            seats={seats}
            suggestedIds={suggestedIds}
            sectionDef={SECTION_DEFS.LATERAL_RIGHT}
            onSeatClick={onSeatClick}
            seatSize="sm"
          />
        </div>
      </div>

      <div className={styles.levelDivider}>
        <div className={styles.levelLine} />
        <span className={styles.levelText}>Balcón · Nivel 2</span>
        <div className={styles.levelLine} />
      </div>

      <div className={styles.balconyLevel}>
        <div className={`${styles.sectionWrapper} ${styles.balconyLeft}`}>
          <SeatSection
            seats={seats}
            suggestedIds={suggestedIds}
            sectionDef={SECTION_DEFS.BALCONY_LEFT}
            onSeatClick={onSeatClick}
            seatSize="sm"
          />
        </div>

        <SeatSection
          seats={seats}
          suggestedIds={suggestedIds}
          sectionDef={SECTION_DEFS.BALCONY_CENTER}
          onSeatClick={onSeatClick}
          seatSize="sm"
        />

        <div className={`${styles.sectionWrapper} ${styles.balconyRight}`}>
          <SeatSection
            seats={seats}
            suggestedIds={suggestedIds}
            sectionDef={SECTION_DEFS.BALCONY_RIGHT}
            onSeatClick={onSeatClick}
            seatSize="sm"
          />
        </div>
      </div>
    </div>
  );
}
