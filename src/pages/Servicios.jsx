import { Link } from 'react-router-dom'
import styles from './Servicios.module.css'

const mainServices = [
  {
    icon: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="1" y="3" width="15" height="13" rx="1"/>
        <path d="M16 8h4l3 3v5h-7V8z"/>
        <circle cx="5.5" cy="18.5" r="2.5"/>
        <circle cx="18.5" cy="18.5" r="2.5"/>
      </svg>
    ),
    title: 'Transporte Nacional',
    subtitle: 'De ciudad a ciudad, sin límites',
    desc: 'Movilizamos tu carga a cualquier ciudad del país con nuestra flota propia de vehículos de última generación. Garantizamos puntualidad y seguridad en cada entrega.',
    features: ['Cobertura en todo el territorio nacional', 'Flota propia y certificada', 'Entrega puerta a puerta', 'Consolidación de carga disponible', 'Manejo de carga refrigerada'],
    color: '#f97316',
  },
  {
    icon: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10"/>
        <line x1="2" y1="12" x2="22" y2="12"/>
        <path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/>
      </svg>
    ),
    title: 'Transporte Internacional',
    subtitle: 'Cruzamos fronteras por ti',
    desc: 'Conectamos tu empresa con mercados internacionales mediante servicios de transporte aéreo, marítimo y terrestre, con gestión aduanera incluida.',
    features: ['Transporte aéreo, marítimo y terrestre', 'Gestión aduanera completa', 'Más de 30 países destino', 'Coordinación de permisos y documentación', 'Seguro de carga internacional'],
    color: '#3b82f6',
  },
  {
    icon: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>
        <polyline points="9 22 9 12 15 12 15 22"/>
      </svg>
    ),
    title: 'Logística y Almacenamiento',
    subtitle: 'Tu carga en buenas manos',
    desc: 'Ofrecemos espacios de almacenamiento estratégicamente ubicados con control de inventario en tiempo real y gestión integral de tu cadena de suministro.',
    features: ['Bodegas climatizadas y seguras', 'Control de inventario digital', 'Gestión de picking y packing', 'Despacho automatizado', 'Reportes en tiempo real'],
    color: '#10b981',
  },
  {
    icon: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/>
        <polyline points="3.27 6.96 12 12.01 20.73 6.96"/>
        <line x1="12" y1="22.08" x2="12" y2="12"/>
      </svg>
    ),
    title: 'Carga Especializada',
    subtitle: 'Soluciones para cargas únicas',
    desc: 'Manejo profesional de cargas especiales: productos peligrosos, sobredimensionados, frágiles o de alto valor, con protocolos de seguridad estrictos.',
    features: ['Carga peligrosa certificada (ADR)', 'Cargas sobredimensionadas', 'Obras de arte y antigüedades', 'Equipos médicos e industriales', 'Vehículos y maquinaria pesada'],
    color: '#8b5cf6',
  },
]

const process = [
  { step: '01', title: 'Solicita tu cotización', desc: 'Completa el formulario con los detalles de tu envío. Recibirás una propuesta personalizada en menos de 2 horas.' },
  { step: '02', title: 'Confirmamos el servicio', desc: 'Nuestro equipo revisa los detalles, confirma disponibilidad y te envía la confirmación de servicio.' },
  { step: '03', title: 'Recolección de la carga', desc: 'Coordinamos la recogida en el lugar que elijas. Verificamos el estado de la mercancía antes de cargar.' },
  { step: '04', title: 'Entrega garantizada', desc: 'Tu carga llega al destino en el tiempo pactado. Recibes notificación de confirmación de entrega.' },
]

export default function Servicios() {
  return (
    <>
      {/* Page Header */}
      <div className={styles.pageHeader}>
        <div className={styles.container}>
          <span className={styles.tag}>Nuestros Servicios</span>
          <h1 className={styles.pageTitle}>Soluciones logísticas para cada necesidad</h1>
          <p className={styles.pageDesc}>
            Desde una caja hasta un contenedor completo, tenemos el servicio perfecto para mover tu carga con seguridad, puntualidad y el mejor precio.
          </p>
        </div>
      </div>

      {/* Services Detail */}
      <section className={styles.servicesSection}>
        <div className={styles.container}>
          {mainServices.map((s, i) => (
            <div key={s.title} className={`${styles.serviceRow} ${i % 2 === 1 ? styles.reverse : ''}`}>
              <div className={styles.serviceInfo}>
                <div className={styles.serviceIconBox} style={{ color: s.color, background: `${s.color}15` }}>
                  {s.icon}
                </div>
                <span className={styles.serviceSubtitle} style={{ color: s.color }}>{s.subtitle}</span>
                <h2 className={styles.serviceTitle}>{s.title}</h2>
                <p className={styles.serviceDesc}>{s.desc}</p>
                <ul className={styles.featureList}>
                  {s.features.map((f) => (
                    <li key={f}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={s.color} strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link to="/cotizacion" className={styles.serviceBtn} style={{ background: s.color }}>
                  Cotizar este servicio
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </Link>
              </div>
              <div className={styles.serviceVisual}>
                <div className={styles.visualCard} style={{ borderColor: `${s.color}30` }}>
                  <div className={styles.visualHeader} style={{ background: `${s.color}15` }}>
                    <div style={{ color: s.color }}>{s.icon}</div>
                    <div>
                      <div className={styles.visualTitle}>{s.title}</div>
                      <div className={styles.visualSub}>Disponible 24/7</div>
                    </div>
                  </div>
                  <div className={styles.visualBody}>
                    <div className={styles.visualStat}>
                      <div className={styles.visualStatVal} style={{ color: s.color }}>98%</div>
                      <div className={styles.visualStatLabel}>Satisfacción</div>
                    </div>
                    <div className={styles.visualDivider} />
                    <div className={styles.visualStat}>
                      <div className={styles.visualStatVal} style={{ color: s.color }}>24h</div>
                      <div className={styles.visualStatLabel}>Respuesta</div>
                    </div>
                    <div className={styles.visualDivider} />
                    <div className={styles.visualStat}>
                      <div className={styles.visualStatVal} style={{ color: s.color }}>100%</div>
                      <div className={styles.visualStatLabel}>Seguro</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className={styles.processSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className={styles.tag}>Proceso</span>
            <h2 className={styles.sectionTitle}>¿Cómo funciona?</h2>
            <p className={styles.sectionDesc}>En 4 simples pasos tu carga está en camino.</p>
          </div>
          <div className={styles.processGrid}>
            {process.map((p, i) => (
              <div key={p.step} className={styles.processCard}>
                <div className={styles.processStep}>{p.step}</div>
                {i < process.length - 1 && <div className={styles.processConnector} />}
                <h3 className={styles.processTitle}>{p.title}</h3>
                <p className={styles.processDesc}>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.cta}>
        <div className={styles.container}>
          <h2 className={styles.ctaTitle}>¿Tienes una necesidad específica?</h2>
          <p className={styles.ctaDesc}>Nuestros asesores están listos para diseñar una solución a tu medida.</p>
          <Link to="/cotizacion" className={styles.ctaBtn}>
            Solicitar Cotización
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </Link>
        </div>
      </section>
    </>
  )
}
