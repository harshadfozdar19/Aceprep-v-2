import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <main className="page auth-page">
      <section className="card auth-card">
        <span className="eyebrow">404</span>
        <h1>Page not found</h1>
        <p className="lead">The requested screen does not exist yet.</p>
        <Link className="button button--primary" to="/">
          Back to home
        </Link>
      </section>
    </main>
  )
}
