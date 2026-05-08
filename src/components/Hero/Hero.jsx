import { useState, useEffect } from 'react'
import styles from './Hero.module.css'

const slides = [
  {
    id: 1,
    tag: 'Nueva Colección 2025',
    title: 'DOMINA TU',
    titleAccent: 'DEPORTE',
    subtitle: 'Equipamiento premium para atletas que no conocen el límite.',
    bg: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a0a 100%)',
    emoji: '🏃',
  },
  {
    id: 2,
    tag: 'Ofertas Exclusivas',
    title: 'SUPERA TUS',
    titleAccent: 'MARCAS',
    subtitle: 'Tecnología de vanguardia en cada producto de nuestra tienda.',
    bg: 'linear-gradient(135deg, #0a0a0a 0%, #1a000a 100%)',
    emoji: '🏋️',
  },
  {
    id: 3,
    tag: 'Envío en 24h',
    title: 'ENTRENA SIN',
    titleAccent: 'PARAR',
    subtitle: 'Recibe tu gear al día siguiente y no pierdas ni un entrenamiento.',
    bg: 'linear-gradient(135deg, #0a0a0a 0%, #000a1a 100%)',
    emoji: '⚽',
  },
]

export default function Hero() {
  const [current, setCurrent] = useState(0)
  const [animating, setAnimating] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => {
      goTo((current + 1) % slides.length)
    }, 4500)
    return () => clearInterval(timer)
  }, [current])

  function goTo(index) {
    setAnimating(true)
    setTimeout(() => {
      setCurrent(index)
      setAnimating(false)
    }, 300)
  }

  const slide = slides[current]

  return (
    <section id="hero" className={styles.hero} style={{ background: slide.bg }}>
      <div className={`${styles.content} ${animating ? styles.fadeOut : styles.fadeIn}`}>
        <span className={styles.tag}>{slide.tag}</span>
        <h1 className={styles.title}>
          {slide.title} <span className={styles.accent}>{slide.titleAccent}</span>
        </h1>
        <p className={styles.subtitle}>{slide.subtitle}</p>
        <div className={styles.actions}>
          <a href="#products" className={styles.btnPrimary}>Ver Productos</a>
          <a href="#features" className={styles.btnSecondary}>Nuestros Valores</a>
        </div>
      </div>

      <div className={`${styles.visual} ${animating ? styles.fadeOut : styles.fadeIn}`}>
        <div className={styles.emojiBox}>
          <span className={styles.emoji}>{slide.emoji}</span>
        </div>
      </div>

      {/* Dots */}
      <div className={styles.dots}>
        {slides.map((_, i) => (
          <button
            key={i}
            className={`${styles.dot} ${i === current ? styles.dotActive : ''}`}
            onClick={() => goTo(i)}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  )
}
