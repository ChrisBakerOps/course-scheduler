import { Routes, Route } from 'react-router-dom'
import NavBar from './components/NavBar'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import LoginPage from './pages/LoginPage.jsx'
import RegisterPage from './pages/RegisterPage.jsx'
import RequireAuth from './components/RequireAuth.jsx'

function App() {
  return (
      <>
      <NavBar />
        <div className="container">
          <Routes>
              <Route path="/" element={<RequireAuth><HomePage /></RequireAuth>} />
            <Route path="/about" element={<AboutPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
          </Routes>
        </div>
      </>
  )
}

export default App