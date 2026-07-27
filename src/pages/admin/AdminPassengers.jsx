import { useEffect, useState } from 'react'
import {
  getTodaysPassengers,
  getUpcomingPassengers,
  getCompletedTrips,
  searchByDate,
  searchByBookingNumber,
} from '../../api/passengerApi'
import StatusBadge from '../../components/StatusBadge'
import { useLanguage } from '../../context/LanguageContext'
import { extractErrorMessage } from '../../utils/format'

const TABS = [
  { value: 'today', label: "Today's Trips" },
  { value: 'upcoming', label: 'Upcoming' },
  { value: 'completed', label: 'Completed' },
  { value: 'date', label: 'Search by Date' },
  { value: 'booking', label: 'Search by Booking No.' },
]

export default function AdminPassengers() {
  const [tab, setTab] = useState('today')
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [dateQuery, setDateQuery] = useState(new Date().toISOString().slice(0, 10))
  const [bookingQuery, setBookingQuery] = useState('')
  const { t } = useLanguage()

  const load = (activeTab = tab) => {
    setError('')
    if (activeTab === 'date' || activeTab === 'booking') return
    setLoading(true)
    const req = activeTab === 'today' ? getTodaysPassengers() : activeTab === 'upcoming' ? getUpcomingPassengers() : getCompletedTrips()
    req
      .then(({ data }) => setRows(data || []))
      .catch((err) => setError(extractErrorMessage(err)))
      .finally(() => setLoading(false))
  }

  useEffect(() => load(tab), [tab])

  const runDateSearch = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const { data } = await searchByDate(dateQuery)
      setRows(data || [])
    } catch (err) {
      setError(extractErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  const runBookingSearch = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const { data } = await searchByBookingNumber(bookingQuery)
      setRows(data || [])
    } catch (err) {
      setError(extractErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <div className="pill-tabs mt-12">
        {TABS.map((tabItem) => (
          <button
            key={tabItem.value}
            className={`pill-tab ${tab === tabItem.value ? 'active' : ''}`}
            onClick={() => setTab(tabItem.value)}
          >
            {t(tabItem.label)}
          </button>
        ))}
      </div>

      {tab === 'date' && (
        <form onSubmit={runDateSearch} style={{ display: 'flex', gap: 10, alignItems: 'end', marginBottom: 16 }}>
          <div className="field">
            <label>{t('Journey Date')}</label>
            <input type="date" value={dateQuery} onChange={(e) => setDateQuery(e.target.value)} />
          </div>
          <button className="btn btn-secondary" type="submit">
            {t('Search')}
          </button>
        </form>
      )}

      {tab === 'booking' && (
        <form onSubmit={runBookingSearch} style={{ display: 'flex', gap: 10, alignItems: 'end', marginBottom: 16 }}>
          <div className="field">
            <label>{t('Booking number')}</label>
            <input
              placeholder="e.g. BK00012345"
              value={bookingQuery}
              onChange={(e) => setBookingQuery(e.target.value)}
            />
          </div>
          <button className="btn btn-secondary" type="submit">
            {t('Search')}
          </button>
        </form>
      )}

      {error && <div className="alert alert-error">{error}</div>}
      {loading && <div className="loading-row">{t('Loading passengers…')}</div>}

      {!loading && (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>{t('Passenger')}</th>
                <th>{t('Mobile')}</th>
                <th>{t('Boarding')}</th>
                <th>{t('Drop')}</th>
                <th>{t('Status')}</th>
                <th>{t('Booking No.')}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, idx) => (
                <tr key={`${r.bookingNumber}-${idx}`}>
                  <td>{r.passengerName}</td>
                  <td>{r.mobileNumber || '—'}</td>
                  <td>{r.boardingPoint}</td>
                  <td>{r.dropPoint}</td>
                  <td>
                    <StatusBadge status={r.bookingStatus} />
                  </td>
                  <td style={{ fontFamily: 'var(--font-mono)' }}>{r.bookingNumber}</td>
                </tr>
              ))}
              {rows.length === 0 && (
                <tr>
                  <td colSpan={6} style={{ textAlign: 'center', color: 'var(--slate-light)' }}>
                    {t('No passengers found.')}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
