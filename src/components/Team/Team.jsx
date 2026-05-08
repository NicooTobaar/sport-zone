import products from '../../assets/productsData'
import styles from './Team.module.css'

// Dummy equipo de trabajo
const teamMembers = [
  { id: 1, name: 'Carlos Mendoza', role: 'Entrenador Fitness', emoji: '💪', stars: 5 },
  { id: 2, name: 'Ana Fuentes', role: 'Especialista Running', emoji: '🏃‍♀️', stars: 5 },
  { id: 3, name: 'Diego Rojas', role: 'Asesor Nutrición', emoji: '🥗', stars: 5 },
]

function ProductCard({ name, category, price, rating, emoji, tag }) {
  return (
    <div className={styles.productCard}>
      {tag && <span className={styles.productTag}>{tag}</span>}
      <div className={styles.productEmoji}>{emoji}</div>
      <div className={styles.productInfo}>
        <span className={styles.productCategory}>{category}</span>
        <h3 className={styles.productName}>{name}</h3>
        <div className={styles.productFooter}>
          <span className={styles.productPrice}>${price.toLocaleString('es-CL')}</span>
          <span className={styles.productRating}>★ {rating}</span>
        </div>
      </div>
    </div>
  )
}

function TeamCard({ name, role, emoji, stars }) {
  return (
    <div className={styles.teamCard}>
      <div className={styles.teamAvatar}>{emoji}</div>
      <div className={styles.teamInfo}>
        <h4 className={styles.teamName}>{name}</h4>
        <p className={styles.teamRole}>{role}</p>
        <div className={styles.stars}>{'★'.repeat(stars)}</div>
      </div>
    </div>
  )
}

export default function Team() {
  return (
    <>
      {/* Products Section */}
      <section id="products" className={styles.productsSection}>
        <div className={styles.sectionHeader}>
          <span className={styles.tag}>Nuestro Catálogo</span>
          <h2 className={styles.title}>PRODUCTOS <span className={styles.accent}>DESTACADOS</span></h2>
        </div>
        <div className={styles.productsGrid}>
          {products.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className={styles.teamSection}>
        <div className={styles.sectionHeader}>
          <span className={styles.tag}>Nuestro Equipo</span>
          <h2 className={styles.title}>EXPERTOS <span className={styles.accent}>DEPORTIVOS</span></h2>
          <p className={styles.subtitle}>Profesionales comprometidos con tu rendimiento.</p>
        </div>
        <div className={styles.teamGrid}>
          {teamMembers.map((member) => (
            <TeamCard key={member.id} {...member} />
          ))}
        </div>
      </section>
    </>
  )
}
