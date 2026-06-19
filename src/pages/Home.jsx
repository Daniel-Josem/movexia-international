import { Link } from 'react-router-dom'
import styles from './Home.module.css'

const services = [
  {
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="1" y="3" width="15" height="13" rx="1"/>
        <path d="M16 8h4l3 3v5h-7V8z"/>
        <circle cx="5.5" cy="18.5" r="2.5"/>
        <circle cx="18.5" cy="18.5" r="2.5"/>
      </svg>
    ),
    title: 'Transporte Nacional',
    desc: 'Movilizamos carga a cualquier ciudad del país con puntualidad y seguridad garantizada.',
    color: '#f97316',
  },
  {
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10"/>
        <line x1="2" y1="12" x2="22" y2="12"/>
        <path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/>
      </svg>
    ),
    title: 'Transporte Internacional',
    desc: 'Entregas rápidas y seguras para empresas que operan más allá de las fronteras.',
    color: '#3b82f6',
  },
  {
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
        <circle cx="12" cy="10" r="3"/>
      </svg>
    ),
    title: 'Rastreo en Tiempo Real',
    desc: 'Monitorea tu envío en cada etapa del proceso con nuestra plataforma de seguimiento.',
    color: '#10b981',
  },
  {
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
    title: 'Carga Segura',
    desc: 'Manejamos tu mercancía con los más altos estándares de seguridad y cuidado.',
    color: '#8b5cf6',
  },
]

const stats = [
  { value: '5000+', label: 'Envíos realizados' },
  { value: '30+', label: 'Países destino' },
  { value: '98%', label: 'Entregas a tiempo' },
  { value: '500+', label: 'Clientes activos' },
]

const testimonials = [
  {
    name: 'Carlos Mejía',
    role: 'Gerente de Logística, Exportex S.A.',
    text: 'Movexia ha transformado nuestra cadena de suministro. Sus tiempos de entrega son impresionantes y el servicio al cliente es excelente.',
    avatar: 'CM',
  },
  {
    name: 'Laura Rodríguez',
    role: 'Directora de Operaciones, TechParts Colombia',
    text: 'Llevamos 3 años trabajando con ellos para nuestros envíos internacionales. Confiables, puntuales y muy profesionales.',
    avatar: 'LR',
  },
  {
    name: 'Andrés Torres',
    role: 'CEO, Distribuidora Nacional',
    text: 'La mejor empresa de transporte que hemos contratado. Su plataforma de rastreo nos da tranquilidad total.',
    avatar: 'AT',
  },
]

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay} />
        <div className={styles.heroBg}>
          <div className={styles.heroDot} style={{ top: '20%', left: '10%' }} />
          <div className={styles.heroDot} style={{ top: '60%', left: '80%' }} />
          <div className={styles.heroDot} style={{ top: '80%', left: '30%' }} />
          <div className={styles.heroLine} style={{ top: '35%', left: '5%', width: '200px', transform: 'rotate(-20deg)' }} />
          <div className={styles.heroLine} style={{ top: '55%', right: '10%', width: '150px', transform: 'rotate(15deg)' }} />
        </div>
        <div className={styles.heroContent}>
          <span className={styles.heroBadge}>Logística de clase mundial</span>
          <h1 className={styles.heroTitle}>
            Conectamos <span className={styles.heroHighlight}>destinos</span>,<br />
            movemos el mundo
          </h1>
          <p className={styles.heroDesc}>
            Soluciones integrales de transporte nacional e internacional para empresas que necesitan confiabilidad, velocidad y excelencia en cada envío.
          </p>
          <div className={styles.heroActions}>
            <Link to="/cotizacion" className={styles.heroCta}>
              Solicitar Cotización
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </Link>
            <Link to="/servicios" className={styles.heroSecondary}>
              Ver Servicios
            </Link>
          </div>
        </div>
        <div className={styles.heroVisual}>
          <div className={styles.heroCard}>
            <div className={styles.heroCardHeader}>
              <div className={styles.dot} style={{ background: '#ef4444' }} />
              <div className={styles.dot} style={{ background: '#f59e0b' }} />
              <div className={styles.dot} style={{ background: '#22c55e' }} />
            </div>
            <div className={styles.heroRoute}>
              <div className={styles.routePoint}>
                <div className={styles.routeDot} style={{ background: '#f97316' }} />
                <div>
                  <div className={styles.routeCity}>Bogotá, Colombia</div>
                  <div className={styles.routeLabel}>Origen</div>
                </div>
              </div>
              <div className={styles.routeLine}>
                <div className={styles.routeArrow}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </div>
              </div>
              <div className={styles.routePoint}>
                <div className={styles.routeDot} style={{ background: '#3b82f6' }} />
                <div>
                  <div className={styles.routeCity}>Ciudad de México</div>
                  <div className={styles.routeLabel}>Destino</div>
                </div>
              </div>
            </div>
            <div className={styles.heroStatus}>
              <div className={styles.statusItem}>
                <span className={styles.statusLabel}>Estado</span>
                <span className={styles.statusValue} style={{ color: '#22c55e' }}>En tránsito</span>
              </div>
              <div className={styles.statusItem}>
                <span className={styles.statusLabel}>ETA</span>
                <span className={styles.statusValue}>2 días</span>
              </div>
              <div className={styles.statusItem}>
                <span className={styles.statusLabel}>Peso</span>
                <span className={styles.statusValue}>450 kg</span>
              </div>
            </div>
            <div className={styles.progressBar}>
              <div className={styles.progressFill} style={{ width: '65%' }} />
            </div>
            <div className={styles.progressLabels}>
              <span>Salida</span>
              <span style={{ color: '#f97316', fontWeight: 600 }}>65%</span>
              <span>Llegada</span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className={styles.stats}>
        <div className={styles.statsGrid}>
          {stats.map((s) => (
            <div key={s.label} className={styles.statItem}>
              <div className={styles.statValue}>{s.value}</div>
              <div className={styles.statLabel}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionTag}>Lo que ofrecemos</span>
            <h2 className={styles.sectionTitle}>Nuestros Servicios</h2>
            <p className={styles.sectionDesc}>
              Ofrecemos soluciones completas de logística y transporte adaptadas a las necesidades de cada empresa.
            </p>
          </div>
          <div className={styles.servicesGrid}>
            {services.map((s) => (
              <div key={s.title} className={styles.serviceCard}>
                <div className={styles.serviceIcon} style={{ color: s.color, background: `${s.color}15` }}>
                  {s.icon}
                </div>
                <h3 className={styles.serviceTitle}>{s.title}</h3>
                <p className={styles.serviceDesc}>{s.desc}</p>
                <Link to="/servicios" className={styles.serviceLink} style={{ color: s.color }}>
                  Saber más
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className={styles.whySection}>
        <div className={styles.container}>
          <div className={styles.whyGrid}>
            <div className={styles.whyText}>
              <span className={styles.sectionTag}>¿Por qué elegirnos?</span>
              <h2 className={styles.sectionTitle} style={{ textAlign: 'left', marginTop: 12 }}>
                La confianza que tu carga merece
              </h2>
              <p style={{ color: 'var(--gray)', lineHeight: 1.7, marginTop: 16, marginBottom: 32 }}>
                Con años de experiencia en el sector logístico, hemos construido una reputación sólida basada en la puntualidad, la transparencia y el cuidado de cada envío.
              </p>
              <div className={styles.whyList}>
                {[
                  { icon: '🚀', title: 'Entregas a tiempo', desc: '98% de nuestros envíos llegan en la fecha pactada.' },
                  { icon: '🔒', title: 'Seguridad garantizada', desc: 'Seguro de carga incluido en todos nuestros servicios.' },
                  { icon: '📱', title: 'Seguimiento 24/7', desc: 'Monitorea tu envío en tiempo real desde cualquier dispositivo.' },
                  { icon: '💬', title: 'Soporte dedicado', desc: 'Un asesor disponible para ti en todo momento.' },
                ].map((item) => (
                  <div key={item.title} className={styles.whyItem}>
                    <span className={styles.whyEmoji}>{item.icon}</span>
                    <div>
                      <div className={styles.whyItemTitle}>{item.title}</div>
                      <div className={styles.whyItemDesc}>{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className={styles.whyVisual}>
              <div className={styles.whyMap}>
                <svg viewBox="0 0 400 280" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
                  <rect width="400" height="280" rx="12" fill="#112244"/>
                  {/* Map grid */}
                  {[0,1,2,3,4,5,6,7].map(i => (
                    <line key={`v${i}`} x1={i*60} y1="0" x2={i*60} y2="280" stroke="rgba(255,255,255,0.04)" strokeWidth="1"/>
                  ))}
                  {[0,1,2,3,4].map(i => (
                    <line key={`h${i}`} x1="0" y1={i*70} x2="400" y2={i*70} stroke="rgba(255,255,255,0.04)" strokeWidth="1"/>
                  ))}
                  {/* Route line */}
                  <path d="M80 200 Q150 120 200 140 Q270 160 330 80" stroke="#f97316" strokeWidth="2" strokeDasharray="6,4" opacity="0.8"/>
                  {/* Points */}
                  <circle cx="80" cy="200" r="8" fill="#f97316"/>
                  <circle cx="80" cy="200" r="14" fill="#f97316" opacity="0.2"/>
                  <circle cx="330" cy="80" r="8" fill="#3b82f6"/>
                  <circle cx="330" cy="80" r="14" fill="#3b82f6" opacity="0.2"/>
                  {/* Moving truck */}
                  <circle cx="200" cy="140" r="6" fill="white"/>
                  <circle cx="200" cy="140" r="12" fill="white" opacity="0.15"/>
                  {/* Labels */}
                  <text x="90" y="220" fill="rgba(255,255,255,0.7)" fontSize="11" fontFamily="sans-serif">Colombia</text>
                  <text x="310" y="72" fill="rgba(255,255,255,0.7)" fontSize="11" fontFamily="sans-serif">Destino</text>
                  <text x="170" y="132" fill="#f97316" fontSize="10" fontFamily="sans-serif">En ruta</text>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className={styles.section} style={{ background: 'var(--gray-light)' }}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionTag}>Testimonios</span>
            <h2 className={styles.sectionTitle}>Lo que dicen nuestros clientes</h2>
          </div>
          <div className={styles.testimonialGrid}>
            {testimonials.map((t) => (
              <div key={t.name} className={styles.testimonialCard}>
                <div className={styles.stars}>★★★★★</div>
                <p className={styles.testimonialText}>"{t.text}"</p>
                <div className={styles.testimonialAuthor}>
                  <div className={styles.avatar}>{t.avatar}</div>
                  <div>
                    <div className={styles.authorName}>{t.name}</div>
                    <div className={styles.authorRole}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className={styles.ctaBanner}>
        <div className={styles.container}>
          <h2 className={styles.ctaTitle}>¿Listo para mover tu carga?</h2>
          <p className={styles.ctaDesc}>Obtén una cotización personalizada en minutos, sin compromisos.</p>
          <Link to="/cotizacion" className={styles.ctaButton}>
            Solicitar Cotización Ahora
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </Link>
        </div>
      </section>
    </>
  )
}
