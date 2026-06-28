import { Link } from 'react-router-dom'
import AppShell from '../components/AppShell.jsx'

export default function Dashboard() {
  return (
    <main className="page">
      <AppShell eyebrow="Dashboard" title="Choose an interview track">
        <p className="lead">
          Separate technical and HR modes keep the experience focused and make later
          AI evaluation and analytics easier to scale.
        </p>
      </AppShell>

      <section className="grid">
        <article className="card stack-card">
          <span className="eyebrow">Technical</span>
          <h2>DSA, backend, frontend, databases, and system design.</h2>
          <Link className="button button--primary" to="/interview/technical">
            Start technical interview
          </Link>
        </article>
        <article className="card stack-card">
          <span className="eyebrow">HR</span>
          <h2>Behavioral, communication, conflict, leadership, and growth.</h2>
          <Link className="button button--primary" to="/interview/hr">
            Start HR interview
          </Link>
        </article>
      </section>
    </main>
  )
}
