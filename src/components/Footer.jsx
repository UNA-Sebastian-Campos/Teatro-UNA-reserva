import styles from '../styles/Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.topRow}>
          <div className={styles.brand}>
            <span className={styles.brandName}>TEATRO-UNA</span>
            <span className={styles.brandTagline}>Universidad Nacional de Costa Rica</span>
          </div>
        </div>

        <div className={styles.contactRow}>
          <div className={styles.contactCard}>
            <span className={styles.contactCardTitle}>Dirección</span>
            <span className={styles.contactCardValue}>
              Campus Omar Dengo, Heredia, Costa Rica
            </span>
          </div>
          <div className={styles.contactCard}>
            <span className={styles.contactCardTitle}>Teléfono</span>
            <span className={styles.contactCardValue}>+506 2277-3386</span>
          </div>
          <div className={styles.contactCard}>
            <span className={styles.contactCardTitle}>Correo</span>
            <span className={styles.contactCardValue}>produccionartescenico@una.cr</span>
          </div>
          <a
            className={`${styles.contactCard} ${styles.contactCardLink}`}
            href="https://www.facebook.com/p/Escuela-de-Arte-Esc%C3%A9nico-Universidad-Nacional-100076098547981/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className={styles.contactCardTitle}>Facebook</span>
            <span className={styles.contactCardValue}>Escuela de Arte Escénico · UNA</span>
          </a>
        </div>

        <div className={styles.dividerLine} />
        <p className={styles.copyright}>
          © {new Date().getFullYear()} Teatro-UNA · Todos los derechos reservados
        </p>
      </div>
    </footer>
  );
}
