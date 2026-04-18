import { useState, useCallback } from 'react';
import SeatMap from './components/SeatMap';
import ReservationPanel from './components/ReservationPanel';
import Footer from './components/Footer';
import { generateSeats, findAllSuggestions } from './utils/seatUtils';
import styles from './styles/App.module.css';

const INITIAL_SEATS = generateSeats();

export default function App() {
  const [seats, setSeats] = useState(INITIAL_SEATS);
  const [suggestions, setSuggestions] = useState([]);
  const [suggestionIndex, setSuggestionIndex] = useState(0);

  const suggestedIds = suggestions[suggestionIndex] ?? new Set();

  const handleSuggest = useCallback(
    (count) => {
      const all = findAllSuggestions(seats, count);
      setSuggestions(all);
      setSuggestionIndex(0);
      return all.length;
    },
    [seats]
  );

  const handleConfirm = useCallback(() => {
    const current = suggestions[suggestionIndex] ?? new Set();
    setSeats((prev) =>
      prev.map((seat) => (current.has(seat.id) ? { ...seat, occupied: true } : seat))
    );
    setSuggestions([]);
    setSuggestionIndex(0);
  }, [suggestions, suggestionIndex]);

  const handleReset = useCallback(() => {
    setSuggestions([]);
    setSuggestionIndex(0);
  }, []);

  const handleNextSuggestion = useCallback(() => {
    setSuggestionIndex((i) => Math.min(i + 1, suggestions.length - 1));
  }, [suggestions.length]);

  const handlePrevSuggestion = useCallback(() => {
    setSuggestionIndex((i) => Math.max(i - 1, 0));
  }, []);

  const totalSeats = seats.length;
  const occupiedCount = seats.filter((s) => s.occupied).length;
  const availableCount = totalSeats - occupiedCount;

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <div className={styles.logoArea}>
            <div className={styles.logoMark}>T</div>
            <div>
              <h1 className={styles.headerTitle}>Teatro-UNA</h1>
              <p className={styles.headerSubtitle}>Sala Principal · Reserva de Asientos</p>
            </div>
          </div>
          <div className={styles.statsBar}>
            <div className={styles.stat}>
              <span className={styles.statValue}>{availableCount}</span>
              <span className={styles.statLabel}>disponibles</span>
            </div>
            <div className={styles.statDivider} />
            <div className={styles.stat}>
              <span className={styles.statValue}>{occupiedCount}</span>
              <span className={styles.statLabel}>ocupados</span>
            </div>
            <div className={styles.statDivider} />
            <div className={styles.stat}>
              <span className={styles.statValue}>{totalSeats}</span>
              <span className={styles.statLabel}>total</span>
            </div>
          </div>
        </div>
      </header>

      <main className={styles.main}>
        <div className={styles.layout}>
          <SeatMap
            seats={seats}
            suggestedIds={suggestedIds}
            onSeatClick={() => {}}
          />
          <ReservationPanel
            suggestedIds={suggestedIds}
            totalSuggestions={suggestions.length}
            suggestionIndex={suggestionIndex}
            onSuggest={handleSuggest}
            onNextSuggestion={handleNextSuggestion}
            onPrevSuggestion={handlePrevSuggestion}
            onConfirm={handleConfirm}
            onReset={handleReset}
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}
