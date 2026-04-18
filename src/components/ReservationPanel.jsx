import { useState } from 'react';
import styles from '../styles/ReservationPanel.module.css';
import { MAX_SEATS_PER_ROW } from '../utils/seatUtils';

export default function ReservationPanel({
  suggestedIds,
  totalSuggestions,
  suggestionIndex,
  onSuggest,
  onNextSuggestion,
  onPrevSuggestion,
  onConfirm,
  onReset,
}) {
  const [seatCount, setSeatCount] = useState(1);
  const [notification, setNotification] = useState(null);

  function handleSuggest() {
    const count = onSuggest(seatCount);
    if (count === 0) {
      setNotification({
        type: 'error',
        message: `No se encontraron ${seatCount} asiento${seatCount !== 1 ? 's' : ''} consecutivos disponibles.`,
      });
    } else {
      setNotification({
        type: 'success',
        message: `${count} opción${count !== 1 ? 'es' : ''} encontrada${count !== 1 ? 's' : ''} para ${seatCount} asiento${seatCount !== 1 ? 's' : ''}.`,
      });
    }
  }

  function handleConfirm() {
    if (suggestedIds.size === 0) {
      setNotification({ type: 'error', message: 'Primero busca asientos disponibles.' });
      return;
    }
    onConfirm();
    setNotification({ type: 'info', message: '¡Reserva confirmada! Disfrute la función.' });
  }

  function handleReset() {
    onReset();
    setNotification(null);
    setSeatCount(1);
  }

  return (
    <aside className={styles.panel}>
      <h2 className={styles.panelTitle}>Reservar Asientos</h2>

      <div className={styles.legend}>
        <div className={styles.legendItem}>
          <span className={`${styles.dot} ${styles.dotAvailable}`} />
          <span>Disponible</span>
        </div>
        <div className={styles.legendItem}>
          <span className={`${styles.dot} ${styles.dotOccupied}`} />
          <span>Ocupado</span>
        </div>
        <div className={styles.legendItem}>
          <span className={`${styles.dot} ${styles.dotSuggested}`} />
          <span>Pre-seleccionado</span>
        </div>
      </div>

      <hr className={styles.divider} />

      <label className={styles.fieldLabel} htmlFor="seatCount">
        Cantidad de asientos
      </label>
      <div className={styles.counterRow}>
        <button
          className={styles.counterBtn}
          onClick={() => setSeatCount((n) => Math.max(1, n - 1))}
        >
          −
        </button>
        <input
          id="seatCount"
          className={styles.counterInput}
          type="number"
          min="1"
          max={MAX_SEATS_PER_ROW}
          value={seatCount}
          onChange={(e) =>
            setSeatCount(Math.min(MAX_SEATS_PER_ROW, Math.max(1, Number(e.target.value))))
          }
        />
        <button
          className={styles.counterBtn}
          onClick={() => setSeatCount((n) => Math.min(MAX_SEATS_PER_ROW, n + 1))}
        >
          +
        </button>
      </div>

      <button className={styles.btnSuggest} onClick={handleSuggest}>
        Buscar asientos
      </button>

      {notification && (
        <div className={`${styles.notification} ${styles[notification.type]}`}>
          {notification.message}
        </div>
      )}

      {totalSuggestions > 0 && (
        <div className={styles.suggestionsNav}>
          <span className={styles.navCounter}>
            Opción <strong>{suggestionIndex + 1}</strong> de {totalSuggestions}
          </span>
          <div className={styles.navControls}>
            <button
              className={styles.navBtn}
              onClick={onPrevSuggestion}
              disabled={suggestionIndex === 0}
              title="Opción anterior"
            >
              ‹
            </button>
            <button
              className={styles.navBtn}
              onClick={onNextSuggestion}
              disabled={suggestionIndex === totalSuggestions - 1}
              title="Siguiente opción"
            >
              ›
            </button>
          </div>
          <button className={styles.btnClear} onClick={handleReset}>
            Limpiar
          </button>
        </div>
      )}

      <button className={styles.btnConfirm} onClick={handleConfirm}>
        Confirmar Reserva
      </button>
    </aside>
  );
}
