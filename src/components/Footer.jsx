import { Link } from 'react-router-dom'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <div className={styles.logo}>
              <svg width="36" height="36" viewBox="0 0 32 32" fill="none">
                <rect width="32" height="32" rx="6" fill="#f97316" />
                <path d="M4 22l7-10 5 6 4-5 8 9" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="24" cy="10" r="3" fill="white" />
              </svg>
              <div>
                <span className={styles.logoMain}>MOVEXIA</span>
                <span className={styles.logoSub}>INTERNATIONAL</span>
              </div>
            </div>
            <p className={styles.tagline}>Conectamos destinos</p>
            <p className={styles.desc}>
              Soluciones de transporte y logística para empresas que necesitan mover su carga de manera segura, rápida y confiable.
            </p>
          </div>

          <div className={styles.col}>
            <h4>Navegación</h4>
            <ul>
              <li><Link to="/">Inicio</Link></li>
              <li><Link to="/servicios">Servicios</Link></li>
              <li><Link to="/cotizacion">Cotización</Link></li>
            </ul>
          </div>

          <div className={styles.col}>
            <h4>Servicios</h4>
            <ul>
              <li><Link to="/servicios">Transporte Nacional</Link></li>
              <li><Link to="/servicios">Transporte Internacional</Link></li>
              <li><Link to="/servicios">Logística Empresarial</Link></li>
              <li><Link to="/servicios">Carga Especializada</Link></li>
            </ul>
          </div>

          <div className={styles.col}>
            <h4>Contacto</h4>
            <ul className={styles.contactList}>
              <li>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8 19.79 19.79 0 01.22 1.18 2 2 0 012.22 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.91a16 16 0 006.08 6.08l1.08-1.08a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
                +57 300 000 0000
              </li>
              <li>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                info@movexia.com
              </li>
              <li>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
                Colombia · Internacional
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>© 2026 MOVEXIA INTERNATIONAL — Conectamos Destinos</p>
          <p className={styles.rights}>Todos los derechos reservados</p>
        </div>
      </div>
    </footer>
  )
}
