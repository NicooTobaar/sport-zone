import styles from './Features.module.css'

/* Componente de propuesta de valor - recibe datos por props */
function FeatureCard({ icon, title, description }) {
  return (
    <div className={styles.card}>
      <div className={styles.iconWrap}>{icon}</div>
      <h3 className={styles.cardTitle}>{title}</h3>
      <p className={styles.cardDesc}>{description}</p>
    </div>
  )
}

export default function Features({ features }) {
  return (
    <section id="features" className={styles.section}>
      <div className={styles.header}>
        <span className={styles.tag}>¿Por qué elegirnos?</span>
        <h2 className={styles.title}>NUESTRA <span className={styles.accent}>PROPUESTA</span></h2>
        <p className={styles.subtitle}>
          En SportZone no solo vendemos equipamiento, entregamos la ventaja competitiva que necesitas.
        </p>
      </div>

      <div className={styles.grid}>
        {features.map((feature) => (
          <FeatureCard key={feature.id} {...feature} />
        ))}
      </div>
    </section>
  )
}
