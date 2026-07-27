import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useLanguage } from '../context/LanguageContext'
import AdminBuses from './admin/AdminBuses'
import AdminCars from './admin/AdminCars'
import AdminPassengers from './admin/AdminPassengers'

const SECTIONS = [
  { value: 'buses', label: 'Buses' },
  { value: 'cars', label: 'Cars' },
  { value: 'passengers', label: 'Passenger Lists' },
]

export default function AdminDashboard() {
  const [section, setSection] = useState('buses')
  const { auth } = useAuth()
  const { t } = useLanguage()

  return (
    <div className="container page-section">
      <h2 className="section-title">{t('Operator Console')}</h2>
      <p className="section-sub">{auth?.fullName ? `${t('Signed in as ')}${auth.fullName}` : t('Manage your fleet.')}</p>

      <div className="tab-row" style={{ background: 'var(--paper-dim)', borderRadius: 8, padding: '6px 6px 0' }}>
        {SECTIONS.map((s) => (
          <button
            key={s.value}
            className={`tab-btn ${section === s.value ? 'active' : ''}`}
            onClick={() => setSection(s.value)}
          >
            {t(s.label)}
          </button>
        ))}
      </div>
      <div className="card" style={{ borderTopLeftRadius: 0 }}>
        {section === 'buses' && <AdminBuses />}
        {section === 'cars' && <AdminCars />}
        {section === 'passengers' && <AdminPassengers />}
      </div>
    </div>
  )
}
