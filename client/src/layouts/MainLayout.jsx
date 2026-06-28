import { Link } from 'react-router-dom'

export default function MainLayout({ children }) {
  return (
    <div className="main-layout">
      <header className="main-layout__header">
        <Link className="brand" to="/">
          AcePrep
        </Link>
        <nav className="main-layout__nav">
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/interview/technical">Technical</Link>
          <Link to="/interview/hr">HR</Link>
        </nav>
      </header>
      <div>{children}</div>
    </div>
  )
}
