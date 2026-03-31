import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import FloatingQuizBtn from './components/FloatingQuizBtn'
import Home from './pages/Home'
import About from './pages/About'
import Schedule from './pages/Schedule'
import Events from './pages/Events'
import Trivia from './pages/Trivia'
import Awards from './pages/Awards'
import Gallery from './pages/Gallery'
import Highlights from './pages/Highlights'
import Links from './pages/Links'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

function AppContent() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/schedule" element={<Schedule />} />
          <Route path="/events" element={<Events />} />
          <Route path="/trivia" element={<Trivia />} />
          <Route path="/awards" element={<Awards />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/highlights" element={<Highlights />} />
          <Route path="/links" element={<Links />} />
        </Routes>
      </main>
      <Footer />
      <FloatingQuizBtn />
      <ScrollToTop />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}
