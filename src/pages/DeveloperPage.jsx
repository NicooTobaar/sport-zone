import Developer from '../components/Developer/Developer'
import Navbar from '../components/Navbar/Navbar'
import Footer from '../components/Footer/Footer'

const devData = {
  name: 'Nicolás Ignacio Tobar Durán',
  career: 'Ingeniería Civil Informática',
  city: 'Talca, Chile',
  github: 'https://github.com/NicooTobaar',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Nicolas&backgroundColor=b6e3f4&top=shortHair&accessories=none&facialHair=beardMedium&facialHairColor=2c1b18',
  bio: 'Estudiante apasionado por el desarrollo web y las tecnologías modernas. Construyendo soluciones digitales desde el sur de Chile.',
}

export default function DeveloperPage() {
  return (
    <>
      <Navbar />
      <Developer {...devData} />
      <Footer />
    </>
  )
}
