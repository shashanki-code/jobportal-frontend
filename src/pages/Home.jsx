import { Link } from 'react-router-dom'

export default function Home({ user }) {
  const username = user ? user.email.split('@')[0] : ''

  return (
    <div className="page-shell">
      <div className="home-layout">
        <header className="home-navbar">
          <div className="logo">Job Portal</div>
          {user && (
            <div className="profile-chip">
              <span>{username}</span>
              <strong>{user.role}</strong>
            </div>
          )}
        </header>

        <div className="auth-card">
          <div className="auth-header">
            <h1>{user ? `Welcome, ${username}` : 'Welcome to Job Portal'}</h1>
            <p className="page-description">
              {user
                ? `You are signed in as ${user.role}. Browse jobs or post new listings.`
                : 'Please login or register to continue. Choose applicant or recruiter.'}
            </p>
          </div>

          <div className="page-actions">
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </div>

          {user && (
            <div className="auth-message">
              Account: {user.email} <br />
              Role: {user.role}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
