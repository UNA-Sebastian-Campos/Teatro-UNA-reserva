import Seat from './Seat';
import styles from '../styles/SeatSection.module.css';

export default function SeatSection({ seats, suggestedIds, sectionDef, onSeatClick, seatSize = 'md' }) {
  const sectionSeats = seats.filter((s) => s.section === sectionDef.id);

  return (
    <div className={styles.section}>
      <span className={styles.label}>{sectionDef.label}</span>
      <div className={styles.rows}>
        {sectionDef.rows.map((row) => {
          const rowSeats = sectionSeats.filter((s) => s.row === row);
          return (
            <div key={row} className={styles.row}>
              <span className={styles.rowLabel}>{row}</span>
              {rowSeats.map((seat) => (
                <Seat
                  key={seat.id}
                  seat={seat}
                  isSuggested={suggestedIds.has(seat.id)}
                  onClick={onSeatClick}
                  size={seatSize}
                />
              ))}
              <span className={styles.rowLabel}>{row}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
