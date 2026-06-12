import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useState } from 'react'
import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import './App.css'

function App() {
  const [registeredUser, setRegisteredUser] = useState(null)
  const [loggedInUser, setLoggedInUser] = useState(null)

  const handleRegister = (newUser) => {
    setRegisteredUser(newUser)
    setLoggedInUser(null)
  }

  const handleLogin = (user) => {
    setLoggedInUser(user)
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home user={loggedInUser} />} />
        <Route path="/login" element={<Login onLogin={handleLogin} registeredUser={registeredUser} />} />
        <Route path="/register" element={<Register onRegister={handleRegister} />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
