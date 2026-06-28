import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function Login() {
  const { signIn } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = (event) => {
    event.preventDefault()
    signIn({ name: 'AcePrep User', email: 'demo@aceprep.app', role: 'user' })
    navigate('/dashboard')
  }

  return (
    <main className="page auth-page">
      <section className="card auth-card">
        <span className="eyebrow">Welcome back</span>
        <h1>Sign in to continue</h1>
        <form className="auth-form" onSubmit={handleSubmit}>
          <label>
            Email
            <input type="email" name="email" placeholder="you@example.com" required />
          </label>
          <label>
            Password
            <input type="password" name="password" placeholder="••••••••" required />
          </label>
          <button className="button button--primary" type="submit">
            Sign in
          </button>
        </form>
        <p className="muted">
          New here? <Link to="/register">Create an account</Link>
        </p>
      </section>
    </main>
  )
}
