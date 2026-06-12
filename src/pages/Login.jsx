import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function Login({ onLogin, registeredUser }) {
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '', role: 'applicant' })
  const [message, setMessage] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setMessage('')

    if (!form.email.trim() || !form.password.trim()) {
      setMessage('Email and password are required.')
      return
    }

    if (registeredUser && registeredUser.email === form.email) {
      onLogin({ email: form.email, role: form.role })
      navigate('/')
      return
    }

    setMessage('No account found with this email. Please register first.')
  }

  return (
    <div className="page-shell">
      <div className="auth-card">
        <div className="auth-header">
          <h1>Login</h1>
          <p className="page-description">Select applicant or recruiter and enter your login details.</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label>
            Email
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
            />
          </label>

          <label>
            Password
            <input
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Enter your password"
            />
          </label>

          <div className="role-row">
            <label>
              <input
                type="radio"
                name="role"
                value="applicant"
                checked={form.role === 'applicant'}
                onChange={handleChange}
              />
              Applicant
            </label>
            <label>
              <input
                type="radio"
                name="role"
                value="recruiter"
                checked={form.role === 'recruiter'}
                onChange={handleChange}
              />
              Recruiter
            </label>
          </div>

          <button className="submit-button" type="submit">
            Login
          </button>
        </form>

        <div className="switch-text">
          Don’t have an account yet? <Link to="/register">Register</Link>
        </div>

        {message && <div className="auth-message">{message}</div>}
      </div>
    </div>
  )
}
