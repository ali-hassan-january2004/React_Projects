import { Link, NavLink, Route, Routes } from 'react-router-dom';
import OnboardingPage from '@/pages/OnboardingPage';
import EditEmployeePage from '@/pages/EditEmployeePage';

export default function App() {
  return (
    <div className="app-shell">
      <header className="topbar">
        <Link to="/" className="brand" aria-label="Peopleflow home">
          <span className="brand-mark" aria-hidden="true">P</span>
          <span className="brand-copy">
            <strong>peopleflow</strong>
            <span>Employee workspace</span>
          </span>
        </Link>

        <nav className="primary-nav" aria-label="Primary navigation">
          <NavLink to="/" end className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
            <span className="nav-index">01</span>
            Onboarding
          </NavLink>
          <NavLink
            to="/employees/1/edit"
            className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
          >
            <span className="nav-index">02</span>
            Employee profile
          </NavLink>
        </nav>

        <div className="workspace-badge">
          <span className="status-dot" />
          People team
        </div>
      </header>

      <main className="page-content">
        <Routes>
          <Route path="/" element={<OnboardingPage />} />
          <Route path="/employees/:id/edit" element={<EditEmployeePage />} />
        </Routes>
      </main>

      <footer className="app-footer">
        <span>Peopleflow</span>
        <span>People operations, made simple.</span>
      </footer>
    </div>
  );
}