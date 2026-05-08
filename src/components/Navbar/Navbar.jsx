import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import styles from './Navbar.module.css'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  // Si estamos en home hace scroll directo, si no navega a home primero
  function handleSectionLink(sectionId) {
    setMenuOpen(false)
    if (location.pathname === '/') {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
    } else {
      navigate('/')
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
      }, 100)
    }
  }

  return (
    <nav className={styles.navbar}>
      <div className={styles.brand}>
        <span className={styles.logo}>⚡</span>
        <span className={styles.brandName}>SPORT<span className={styles.accent}>ZONE</span></span>
      </div>

      <ul className={`${styles.navLinks} ${menuOpen ? styles.open : ''}`}>
        <li><button onClick={() => handleSectionLink('hero')}>Inicio</button></li>
        <li><button onClick={() => handleSectionLink('features')}>Propuestas</button></li>
        <li><button onClick={() => handleSectionLink('products')}>Productos</button></li>
        <li><button onClick={() => handleSectionLink('team')}>Equipo</button></li>
        <li>
          <Link
            to="/developer"
            className={location.pathname === '/developer' ? styles.active : ''}
            onClick={() => setMenuOpen(false)}
          >
            Developer
          </Link>
        </li>
      </ul>

      <button className={styles.ctaBtn} onClick={() => handleSectionLink('products')}>
        Comprar Ahora
      </button>

      <button
        className={styles.hamburger}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Menú"
      >
        <span className={`${styles.bar} ${menuOpen ? styles.barOpen1 : ''}`}></span>
        <span className={`${styles.bar} ${menuOpen ? styles.barOpen2 : ''}`}></span>
        <span className={`${styles.bar} ${menuOpen ? styles.barOpen3 : ''}`}></span>
      </button>
    </nav>
  )
}
