export default function AppShell({ title, eyebrow, children }) {
  return (
    <section className="app-shell">
      <div className="app-shell__copy">
        {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
        <h1>{title}</h1>
        {children}
      </div>
    </section>
  )
}
