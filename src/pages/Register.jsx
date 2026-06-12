import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Register({ onRegister }) {
  const [form, setForm] = useState({ fullName: '', email: '', password: '', confirmPassword: '' })
  const [message, setMessage] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setMessage('')

    if (!form.fullName.trim() || !form.email.trim() || !form.password.trim() || !form.confirmPassword.trim()) {
      setMessage('Please fill in every field.')
      return
    }

    if (form.password !== form.confirmPassword) {
      setMessage('Passwords do not match.')
      return
    }

    onRegister({ name: form.fullName, email: form.email })
    setMessage('Registration successful. You can now login.')
    setForm({ fullName: '', email: '', password: '', confirmPassword: '' })
  }

  return (
    <div className="page-shell">
      <div className="auth-card">
        <div className="auth-header">
          <h1>Register</h1>
          <p className="page-description">Create an account to apply or post jobs on the portal.</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label>
            Full name
            <input
              name="fullName"
              type="text"
              value={form.fullName}
              onChange={handleChange}
              placeholder="Your name"
            />
          </label>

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
              placeholder="Enter a password"
            />
          </label>

          <label>
            Confirm password
            <input
              name="confirmPassword"
              type="password"
              value={form.confirmPassword}
              onChange={handleChange}
              placeholder="Repeat your password"
            />
          </label>

          <button className="submit-button" type="submit">
            Register
          </button>
        </form>

        <div className="switch-text">
          Already have an account? <Link to="/login">Login</Link>
        </div>

        {message && <div className="auth-message">{message}</div>}
      </div>
    </div>
  )
}
