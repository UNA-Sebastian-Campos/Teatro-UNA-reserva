import styles from '../styles/Seat.module.css';

export default function Seat({ seat, isSuggested, onClick, size = 'md' }) {
  const stateClass = seat.occupied
    ? styles.occupied
    : isSuggested
    ? styles.suggested
    : styles.available;

  const sizeClass = size === 'sm' ? styles.small : '';

  const title = seat.occupied
    ? `Asiento ${seat.row}${seat.number} — Ocupado`
    : `Asiento ${seat.row}${seat.number} — Disponible`;

  return (
    <button
      className={`${styles.seat} ${sizeClass} ${stateClass}`}
      onClick={() => !seat.occupied && onClick(seat.id)}
      disabled={seat.occupied}
      title={title}
      aria-label={title}
    >
      <span className={styles.seatNumber}>{seat.number}</span>
    </button>
  );
}
