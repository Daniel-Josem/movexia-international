import { useState } from 'react'
import styles from './Cotizacion.module.css'

const tiposServicio = [
  { value: 'nacional', label: 'Transporte Nacional' },
  { value: 'internacional', label: 'Transporte Internacional' },
  { value: 'almacenamiento', label: 'Logística y Almacenamiento' },
  { value: 'especializada', label: 'Carga Especializada' },
]

const tipoCarga = [
  { value: 'general', label: 'Carga General' },
  { value: 'refrigerada', label: 'Carga Refrigerada' },
  { value: 'peligrosa', label: 'Mercancía Peligrosa' },
  { value: 'fragil', label: 'Frágil / Alto Valor' },
  { value: 'sobredimensionada', label: 'Sobredimensionada' },
]

const unidades = [
  { value: 'kg', label: 'Kilogramos (kg)' },
  { value: 'ton', label: 'Toneladas (ton)' },
  { value: 'lb', label: 'Libras (lb)' },
]

export default function Cotizacion() {
  const [form, setForm] = useState({
    nombre: '',
    empresa: '',
    email: '',
    telefono: '',
    servicio: '',
    origen: '',
    destino: '',
    tipoCarga: '',
    peso: '',
    unidadPeso: 'kg',
    largo: '',
    ancho: '',
    alto: '',
    descripcion: '',
    fechaRecogida: '',
    recogida: false,
  })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
    }, 1800)
  }

  if (submitted) {
    return (
      <div className={styles.successPage}>
        <div className={styles.successCard}>
          <div className={styles.successIcon}>
            <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/>
              <polyline points="9 12 11 14 15 10"/>
            </svg>
          </div>
          <h2 className={styles.successTitle}>¡Cotización enviada!</h2>
          <p className={styles.successDesc}>
            Hemos recibido tu solicitud. Un asesor de <strong>Movexia International</strong> se pondrá en contacto contigo en menos de 2 horas hábiles a través de <strong>{form.email}</strong>.
          </p>
          <div className={styles.successInfo}>
            <div className={styles.successInfoItem}>
              <span className={styles.successInfoLabel}>Servicio solicitado</span>
              <span className={styles.successInfoVal}>{tiposServicio.find(t => t.value === form.servicio)?.label || form.servicio}</span>
            </div>
            <div className={styles.successInfoItem}>
              <span className={styles.successInfoLabel}>Ruta</span>
              <span className={styles.successInfoVal}>{form.origen} → {form.destino}</span>
            </div>
            <div className={styles.successInfoItem}>
              <span className={styles.successInfoLabel}>Peso</span>
              <span className={styles.successInfoVal}>{form.peso} {form.unidadPeso}</span>
            </div>
          </div>
          <button className={styles.successBtn} onClick={() => { setSubmitted(false); setForm({ nombre:'',empresa:'',email:'',telefono:'',servicio:'',origen:'',destino:'',tipoCarga:'',peso:'',unidadPeso:'kg',largo:'',ancho:'',alto:'',descripcion:'',fechaRecogida:'',recogida:false }) }}>
            Hacer otra cotización
          </button>
        </div>
      </div>
    )
  }

  return (
    <>
      <div className={styles.pageHeader}>
        <div className={styles.container}>
          <span className={styles.tag}>Cotización</span>
          <h1 className={styles.pageTitle}>Solicita tu Cotización</h1>
          <p className={styles.pageDesc}>
            Completa el formulario y recibe una propuesta personalizada en menos de 2 horas hábiles.
          </p>
        </div>
      </div>

      <div className={styles.mainContent}>
        <div className={styles.container}>
          <div className={styles.layout}>

            {/* Form */}
            <form className={styles.form} onSubmit={handleSubmit}>
              <div className={styles.formSection}>
                <h3 className={styles.formSectionTitle}>
                  <span className={styles.stepNum}>1</span>
                  Información de contacto
                </h3>
                <div className={styles.row2}>
                  <div className={styles.field}>
                    <label className={styles.label}>Nombre completo *</label>
                    <input
                      type="text"
                      name="nombre"
                      value={form.nombre}
                      onChange={handleChange}
                      placeholder="Juan Pérez"
                      className={styles.input}
                      required
                    />
                  </div>
                  <div className={styles.field}>
                    <label className={styles.label}>Empresa</label>
                    <input
                      type="text"
                      name="empresa"
                      value={form.empresa}
                      onChange={handleChange}
                      placeholder="Nombre de tu empresa"
                      className={styles.input}
                    />
                  </div>
                </div>
                <div className={styles.row2}>
                  <div className={styles.field}>
                    <label className={styles.label}>Correo electrónico *</label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="juan@empresa.com"
                      className={styles.input}
                      required
                    />
                  </div>
                  <div className={styles.field}>
                    <label className={styles.label}>Teléfono / WhatsApp *</label>
                    <input
                      type="tel"
                      name="telefono"
                      value={form.telefono}
                      onChange={handleChange}
                      placeholder="+57 300 000 0000"
                      className={styles.input}
                      required
                    />
                  </div>
                </div>
              </div>

              <div className={styles.formSection}>
                <h3 className={styles.formSectionTitle}>
                  <span className={styles.stepNum}>2</span>
                  Detalles del envío
                </h3>
                <div className={styles.field}>
                  <label className={styles.label}>Tipo de servicio *</label>
                  <select name="servicio" value={form.servicio} onChange={handleChange} className={styles.select} required>
                    <option value="">Selecciona un servicio</option>
                    {tiposServicio.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
                  </select>
                </div>
                <div className={styles.row2}>
                  <div className={styles.field}>
                    <label className={styles.label}>Ciudad / País de origen *</label>
                    <input
                      type="text"
                      name="origen"
                      value={form.origen}
                      onChange={handleChange}
                      placeholder="Bogotá, Colombia"
                      className={styles.input}
                      required
                    />
                  </div>
                  <div className={styles.field}>
                    <label className={styles.label}>Ciudad / País de destino *</label>
                    <input
                      type="text"
                      name="destino"
                      value={form.destino}
                      onChange={handleChange}
                      placeholder="Ciudad de México, México"
                      className={styles.input}
                      required
                    />
                  </div>
                </div>
                <div className={styles.row2}>
                  <div className={styles.field}>
                    <label className={styles.label}>Tipo de carga *</label>
                    <select name="tipoCarga" value={form.tipoCarga} onChange={handleChange} className={styles.select} required>
                      <option value="">Selecciona el tipo</option>
                      {tipoCarga.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
                    </select>
                  </div>
                  <div className={styles.field}>
                    <label className={styles.label}>Fecha de recogida deseada</label>
                    <input
                      type="date"
                      name="fechaRecogida"
                      value={form.fechaRecogida}
                      onChange={handleChange}
                      className={styles.input}
                    />
                  </div>
                </div>
              </div>

              <div className={styles.formSection}>
                <h3 className={styles.formSectionTitle}>
                  <span className={styles.stepNum}>3</span>
                  Dimensiones y peso
                </h3>
                <div className={styles.row3}>
                  <div className={styles.field}>
                    <label className={styles.label}>Peso *</label>
                    <input
                      type="number"
                      name="peso"
                      value={form.peso}
                      onChange={handleChange}
                      placeholder="0"
                      className={styles.input}
                      min="0"
                      required
                    />
                  </div>
                  <div className={styles.field}>
                    <label className={styles.label}>Unidad</label>
                    <select name="unidadPeso" value={form.unidadPeso} onChange={handleChange} className={styles.select}>
                      {unidades.map(u => <option key={u.value} value={u.value}>{u.label}</option>)}
                    </select>
                  </div>
                </div>
                <div className={styles.dimensionsRow}>
                  <div className={styles.field}>
                    <label className={styles.label}>Largo (cm)</label>
                    <input type="number" name="largo" value={form.largo} onChange={handleChange} placeholder="0" className={styles.input} min="0" />
                  </div>
                  <span className={styles.dimSep}>×</span>
                  <div className={styles.field}>
                    <label className={styles.label}>Ancho (cm)</label>
                    <input type="number" name="ancho" value={form.ancho} onChange={handleChange} placeholder="0" className={styles.input} min="0" />
                  </div>
                  <span className={styles.dimSep}>×</span>
                  <div className={styles.field}>
                    <label className={styles.label}>Alto (cm)</label>
                    <input type="number" name="alto" value={form.alto} onChange={handleChange} placeholder="0" className={styles.input} min="0" />
                  </div>
                </div>
              </div>

              <div className={styles.formSection}>
                <h3 className={styles.formSectionTitle}>
                  <span className={styles.stepNum}>4</span>
                  Información adicional
                </h3>
                <div className={styles.field}>
                  <label className={styles.label}>Descripción de la carga</label>
                  <textarea
                    name="descripcion"
                    value={form.descripcion}
                    onChange={handleChange}
                    placeholder="Describe brevemente la mercancía, condiciones especiales de manejo, etc."
                    className={styles.textarea}
                    rows={4}
                  />
                </div>
                <label className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    name="recogida"
                    checked={form.recogida}
                    onChange={handleChange}
                    className={styles.checkbox}
                  />
                  <span className={styles.checkMark} />
                  <span>Solicitar servicio de recogida en dirección específica</span>
                </label>
              </div>

              <button type="submit" className={styles.submitBtn} disabled={loading}>
                {loading ? (
                  <>
                    <span className={styles.spinner} />
                    Enviando cotización...
                  </>
                ) : (
                  <>
                    Calcular Cotización
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                  </>
                )}
              </button>
            </form>

            {/* Sidebar */}
            <aside className={styles.sidebar}>
              <div className={styles.sideCard}>
                <h4 className={styles.sideTitle}>¿Por qué cotizar con nosotros?</h4>
                <ul className={styles.sideList}>
                  {[
                    { icon: '⚡', text: 'Respuesta en menos de 2 horas hábiles' },
                    { icon: '💰', text: 'Precios competitivos y transparentes' },
                    { icon: '🛡️', text: 'Seguro de carga incluido' },
                    { icon: '📍', text: 'Rastreo en tiempo real' },
                    { icon: '🤝', text: 'Asesor dedicado para tu cuenta' },
                    { icon: '✅', text: 'Sin compromisos, cotización gratuita' },
                  ].map(({ icon, text }) => (
                    <li key={text}>
                      <span>{icon}</span>
                      <span>{text}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className={styles.sideCard} style={{ background: 'var(--orange)', color: 'white' }}>
                <h4 style={{ color: 'white', marginBottom: 8 }}>¿Necesitas ayuda?</h4>
                <p style={{ fontSize: 14, opacity: 0.9, marginBottom: 16, lineHeight: 1.6 }}>
                  Nuestros asesores están disponibles para guiarte en todo el proceso.
                </p>
                <div className={styles.contactItem}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8 19.79 19.79 0 01.22 1.18 2 2 0 012.22 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.91a16 16 0 006.08 6.08l1.08-1.08a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
                  <span>+57 300 000 0000</span>
                </div>
                <div className={styles.contactItem}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                  <span>cotizaciones@movexia.com</span>
                </div>
              </div>

              <div className={styles.sideCard}>
                <h4 className={styles.sideTitle}>Clientes que confían en nosotros</h4>
                <div className={styles.clientLogos}>
                  {['EX', 'TK', 'MC', 'NL', 'AG', 'BP'].map((c) => (
                    <div key={c} className={styles.clientLogo}>{c}</div>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </>
  )
}
