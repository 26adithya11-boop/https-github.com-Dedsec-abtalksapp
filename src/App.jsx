import { Routes, Route } from 'react-router-dom'
import { ThemeProvider } from './contexts/ThemeContext'
import { ViewportProvider } from './contexts/ViewportContext'
import Navbar from './components/Navbar'
import Landing from './pages/Landing'
import Dashboard from './pages/Dashboard'
import ChallengeDay from './pages/ChallengeDay'

function App() {
  return (
    <ThemeProvider>
      <ViewportProvider>
        <div className="min-h-screen bg-surface text-ink antialiased transition-colors duration-500">
          <Navbar />
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/day/:day" element={<ChallengeDay />} />
          </Routes>
        </div>
      </ViewportProvider>
    </ThemeProvider>
  )
}

export default App
