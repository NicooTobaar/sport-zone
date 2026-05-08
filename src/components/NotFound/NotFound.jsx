import { Link } from 'react-router-dom'
import styles from './NotFound.module.css'

export default function NotFound() {
  return (
    <div className={styles.page}>
      <div className={styles.content}>
        <span className={styles.emoji}>🏁</span>
        <h1 className={styles.code}>404</h1>
        <p className={styles.message}>Página no encontrada</p>
        <p className={styles.sub}>La ruta que buscas no existe en SportZone.</p>
        <Link to="/" className={styles.btn}>← Volver al Inicio</Link>
      </div>
    </div>
  )
}
