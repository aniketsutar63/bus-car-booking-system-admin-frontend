import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useLanguage } from '../context/LanguageContext'

export default function Navbar() {
  const { isAuthenticated, auth, logout } = useAuth()
  const { t, isMarathi, toggleLanguage } = useLanguage()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="brand">
          <span className="brand-mark">WP</span>
          {t('Waypoint')} <span style={{ opacity: 0.7, fontWeight: 500 }}>&middot; {t('Operator Console')}</span>
        </Link>
        <nav className="nav-links">
          {isAuthenticated ? (
            <>
              <span className="nav-tag">{isAdminTag(auth, t)}</span>
              <button onClick={handleLogout}>{t('Log out')}</button>
            </>
          ) : (
            <>
              <Link to="/login">{t('Log in')}</Link>
              <Link to="/register">{t('Register fleet')}</Link>
            </>
          )}

          <button
            type="button"
            className="lang-toggle-btn"
            onClick={toggleLanguage}
            aria-label="Switch language / भाषा बदला"
            title="Switch language / भाषा बदला"
          >
            {isMarathi ? 'English' : 'मराठी'}
          </button>
        </nav>
      </div>
    </header>
  )
}

function isAdminTag(auth, t) {
  return auth?.fullName || auth?.companyName || t('ADMIN')
}
