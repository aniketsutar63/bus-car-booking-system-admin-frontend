import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { registerAdmin } from '../api/authApi'
import { useLanguage } from '../context/LanguageContext'
import { extractErrorMessage } from '../utils/format'

const initial = {
  companyName: '',
  ownerName: '',
  email: '',
  mobileNumber: '',
  password: '',
  gstNumber: '',
  address: '',
  city: '',
  state: '',
}

export default function AdminRegister() {
  const [form, setForm] = useState(initial)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const navigate = useNavigate()
  const { t } = useLanguage()

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      await registerAdmin(form)
      setSuccess(true)
      setTimeout(() => navigate('/login'), 1200)
    } catch (err) {
      setError(extractErrorMessage(err))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="auth-wrap">
      <div className="auth-card" style={{ maxWidth: 560 }}>
        <h2>{t('Register your fleet ')}</h2>
        <p className="section-sub">{t('List buses and cars, manage seats and track passengers.')}</p>

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="field">
              <label htmlFor="companyName">{t('Company name')}</label>
              <input id="companyName" required value={form.companyName} onChange={update('companyName')} />
            </div>
            <div className="field">
              <label htmlFor="ownerName">{t('Owner name')}</label>
              <input id="ownerName" required value={form.ownerName} onChange={update('ownerName')} />
            </div>
            <div className="field">
              <label htmlFor="email">{t('Email')}</label>
              <input id="email" type="email" required value={form.email} onChange={update('email')} />
            </div>
            <div className="field">
              <label htmlFor="mobileNumber">{t('Mobile number')}</label>
              <input
                id="mobileNumber"
                required
                pattern="[0-9]{10}"
                title="10 digit mobile number"
                value={form.mobileNumber}
                onChange={update('mobileNumber')}
              />
            </div>
            <div className="field">
              <label htmlFor="password">{t('Password')}</label>
              <input
                id="password"
                type="password"
                required
                minLength={8}
                value={form.password}
                onChange={update('password')}
              />
            </div>
            <div className="field">
              <label htmlFor="gstNumber">{t('GST number')}</label>
              <input id="gstNumber" value={form.gstNumber} onChange={update('gstNumber')} />
            </div>
            <div className="field">
              <label htmlFor="city">{t('City')}</label>
              <input id="city" value={form.city} onChange={update('city')} />
            </div>
            <div className="field">
              <label htmlFor="state">{t('State')}</label>
              <input id="state" value={form.state} onChange={update('state')} />
            </div>
            <div className="field">
              <label htmlFor="address">{t('Address')}</label>
              <input id="address" value={form.address} onChange={update('address')} />
            </div>
          </div>

          {error && <div className="alert alert-error">{error}</div>}
          {success && <div className="alert alert-success">{t('Operator account created. Redirecting to log in…')}</div>}

          <button className="btn btn-primary btn-block" type="submit" disabled={submitting}>
            {submitting ? t('Creating account…') : t('Register fleet')}
          </button>
        </form>

        <div className="auth-switch">
          {t('Already registered? ')}<Link to="/login">{t('Log in')}</Link>
        </div>
      </div>
    </div>
  )
}
