import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function Register() {
  const { signIn } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = (event) => {
    event.preventDefault()
    signIn({ name: 'AcePrep User', email: 'new@aceprep.app', role: 'user' })
    navigate('/dashboard')
  }

  return (
    <main className="page auth-page">
      <section className="card auth-card">
        <span className="eyebrow">Create account</span>
        <h1>Start your interview workspace</h1>
        <form className="auth-form" onSubmit={handleSubmit}>
          <label>
            Name
            <input type="text" name="name" placeholder="Harsh" required />
          </label>
          <label>
            Email
            <input type="email" name="email" placeholder="you@example.com" required />
          </label>
          <label>
            Password
            <input type="password" name="password" placeholder="Create a password" required />
          </label>
          <button className="button button--primary" type="submit">
            Create account
          </button>
        </form>
        <p className="muted">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </section>
    </main>
  )
}
