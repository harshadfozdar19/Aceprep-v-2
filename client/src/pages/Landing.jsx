import { Link } from 'react-router-dom'

const highlights = [
  'JWT auth and authorization',
  'Technical and HR interview modes',
  'Speech-to-text answers',
  'LLM feedback with ratings',
  'Multi-user ready backend',
  'Free deployment stack',
]

export default function Landing() {
  return (
    <main className="page page--landing">
      <section className="hero card">
        <div>
          <span className="eyebrow">AcePrep Interview Platform</span>
          <h1>Practice interviews like a real candidate-facing product.</h1>
          <p className="lead">
            A MERN rebuild for technical and HR interviews with free-tier deployment,
            multi-user support, speech-to-text responses, and AI feedback.
          </p>
          <div className="actions">
            <Link className="button button--primary" to="/register">
              Create account
            </Link>
            <Link className="button button--ghost" to="/login">
              Sign in
            </Link>
          </div>
        </div>
        <div className="hero__panel">
          <div className="metric">
            <span>Two modes</span>
            <strong>Technical + HR</strong>
          </div>
          <div className="metric">
            <span>Evaluation</span>
            <strong>Clarity and rating / 10</strong>
          </div>
          <div className="metric">
            <span>Voice input</span>
            <strong>Browser speech recognition</strong>
          </div>
        </div>
      </section>

      <section className="grid">
        <article className="card stack-card">
          <span className="eyebrow">Technical interview</span>
          <h2>Follow-up questions that adapt to the answer.</h2>
          <p>
            Built for DSA, React, Node, databases, and system design. The evaluator
            can probe deeper when the response is vague.
          </p>
        </article>
        <article className="card stack-card">
          <span className="eyebrow">HR interview</span>
          <h2>Behavioral questions that feel conversational.</h2>
          <p>
            Responses are scored for clarity, confidence, and completeness so the user
            gets practical feedback after each answer.
          </p>
        </article>
      </section>

      <section className="card feature-list">
        <h2>Base architecture</h2>
        <ul>
          {highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
    </main>
  )
}
