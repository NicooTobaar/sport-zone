import Navbar from '../components/Navbar/Navbar'
import Hero from '../components/Hero/Hero'
import Features from '../components/Features/Features'
import Team from '../components/Team/Team'
import Footer from '../components/Footer/Footer'

const featuresData = [
  {
    id: 1,
    icon: '⚡',
    title: 'Rendimiento Elite',
    description: 'Equipamiento de alta tecnología para atletas que buscan superar sus límites cada día.',
  },
  {
    id: 2,
    icon: '🎯',
    title: 'Asesoría Experta',
    description: 'Nuestro equipo de especialistas te guía para elegir el gear perfecto según tu disciplina.',
  },
  {
    id: 3,
    icon: '🚀',
    title: 'Envío Express',
    description: 'Recibe tus productos en 24 horas para que no pares ni un día tu entrenamiento.',
  },
]

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Features features={featuresData} />
      <Team />
      <Footer />
    </>
  )
}
