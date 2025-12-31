import { Route, Routes } from 'react-router-dom'
import './App.css'
import { Home } from './pages/Home'
import { Agence } from './pages/Agence'
import { Projects } from './pages/Projects'
import { Navbar } from './components/navigation/Navbar.jsx'
import { FullScreenNav } from './components/navigation/FullScreenNav.jsx'


function App() {
  return (
    <>
      <div>
        <Navbar />
        < FullScreenNav />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/agency" element={<Agence />} />
          <Route path="/projects" element={<Projects />} />
        </Routes>
      </div>
    </>
  )
}

export default App
