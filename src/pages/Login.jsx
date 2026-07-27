import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useLanguage } from '../context/LanguageContext'
import { extractErrorMessage } from '../utils/format'

export default function Login() {
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const { loginAsAdmin } = useAuth()
  const { t } = useLanguage()
  const navigate = useNavigate()
  const { state } = useLocation()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      await loginAsAdmin(identifier, password)
      navigate(state?.from?.pathname || '/')
    } catch (err) {
      setError(extractErrorMessage(err))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <h2>{t('Operator Console')}</h2>
        <p className="section-sub">{t('Log in to manage your fleet.')}</p>

        <form onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="identifier">{t('Email or mobile number')}</label>
            <input id="identifier" required value={identifier} onChange={(e) => setIdentifier(e.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="password">{t('Password')}</label>
            <input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          {error && <div className="alert alert-error">{error}</div>}
          <button className="btn btn-primary btn-block" type="submit" disabled={submitting}>
            {submitting ? t('Logging in…') : t('Log in')}
          </button>
        </form>

        <div className="auth-switch">
          {t('New operator? ')}<Link to="/register">{t('Register your fleet')}</Link>
        </div>
      </div>
    </div>
  )
}
