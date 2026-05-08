import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import DeveloperPage from './pages/DeveloperPage'
import NotFound from './components/NotFound/NotFound'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/developer" element={<DeveloperPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
