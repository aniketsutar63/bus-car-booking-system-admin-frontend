import { useEffect, useState } from 'react'
import { getAllBuses, addBus, updateBus, deleteBus, updateSeatAvailability } from '../../api/busApi'
import { useLanguage } from '../../context/LanguageContext'
import { formatCurrency, formatTime, formatDate, titleCase, extractErrorMessage } from '../../utils/format'

const today = new Date().toISOString().slice(0, 10)

const emptyForm = {
  busName: '',
  busNumber: '',
  busType: 'SEATER',
  totalSeats: 40,
  availableSeats: 40,
  source: '',
  destination: '',
  travelDate: today,
  boardingTime: '09:00',
  arrivalTime: '17:00',
  fare: '',
  driverName: '',
  driverMobile: '',
  ac: false,
  rating: '',
}

export default function AdminBuses() {
  const [buses, setBuses] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [submitting, setSubmitting] = useState(false)
  const { t } = useLanguage()

  const load = () => {
    setLoading(true)
    getAllBuses()
      .then(({ data }) => setBuses(data || []))
      .catch((err) => setError(extractErrorMessage(err)))
      .finally(() => setLoading(false))
  }

  useEffect(load, [])

  const openAdd = () => {
    setForm(emptyForm)
    setEditingId(null)
    setShowForm(true)
  }

  const openEdit = (bus) => {
    setForm({
      busName: bus.busName || '',
      busNumber: bus.busNumber || '',
      busType: bus.busType || 'SEATER',
      totalSeats: bus.totalSeats ?? '',
      availableSeats: bus.availableSeats ?? '',
      source: bus.source || '',
      destination: bus.destination || '',
      travelDate: bus.travelDate || today,
      boardingTime: bus.boardingTime ? bus.boardingTime.slice(0, 5) : '',
      arrivalTime: bus.arrivalTime ? bus.arrivalTime.slice(0, 5) : '',
      fare: bus.fare ?? '',
      driverName: bus.driverName || '',
      driverMobile: bus.driverMobile || '',
      ac: !!bus.ac,
      rating: bus.rating ?? '',
    })
    setEditingId(bus.busId)
    setShowForm(true)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setError('')
    try {
      const payload = {
        ...form,
        totalSeats: Number(form.totalSeats),
        availableSeats: form.availableSeats === '' ? undefined : Number(form.availableSeats),
        fare: Number(form.fare),
        rating: form.rating === '' ? null : Number(form.rating),
        boardingTime: form.boardingTime ? `${form.boardingTime}:00` : null,
        arrivalTime: form.arrivalTime ? `${form.arrivalTime}:00` : null,
      }
      if (editingId) {
        await updateBus(editingId, payload)
      } else {
        await addBus(payload)
      }
      setShowForm(false)
      load()
    } catch (err) {
      setError(extractErrorMessage(err))
    } finally {
      setSubmitting(false)
    }
  }

  const handleDelete = async (busId) => {
    if (!window.confirm(t('Delete this bus?'))) return
    try {
      await deleteBus(busId)
      load()
    } catch (err) {
      setError(extractErrorMessage(err))
    }
  }

  const handleSeats = async (busId, current) => {
    const value = window.prompt(t('New available seats:'), current)
    if (value === null) return
    try {
      await updateSeatAvailability(busId, Number(value))
      load()
    } catch (err) {
      setError(extractErrorMessage(err))
    }
  }

  return (
    <div>
      <div className="flex-between mt-12">
        <p className="section-sub" style={{ margin: 0 }}>
          {buses.length} {buses.length === 1 ? t(' bus in your fleet') : t(' buses in your fleet')}
        </p>
        <button className="btn btn-primary" onClick={openAdd}>
          {t('+ Add Bus')}
        </button>
      </div>

      {error && <div className="alert alert-error mt-12">{error}</div>}

      {showForm && (
        <div className="card mt-12">
          <h3 className="section-title" style={{ fontSize: '1.05rem' }}>
            {editingId ? t('Edit Bus') : t('Add Bus')}
          </h3>
          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="field">
                <label>{t('Bus name')}</label>
                <input required value={form.busName} onChange={(e) => setForm({ ...form, busName: e.target.value })} />
              </div>
              <div className="field">
                <label>{t('Bus number')}</label>
                <input
                  required
                  value={form.busNumber}
                  onChange={(e) => setForm({ ...form, busNumber: e.target.value })}
                />
              </div>
              <div className="field">
                <label>{t('Bus type')}</label>
                <select value={form.busType} onChange={(e) => setForm({ ...form, busType: e.target.value })}>
                  <option value="SEATER">{t('Seater')}</option>
                  <option value="SLEEPER">{t('Sleeper')}</option>
                  <option value="SEMI_SLEEPER">{t('Semi Sleeper')}</option>
                </select>
              </div>
              <div className="field">
                <label>{t('Total seats')}</label>
                <input
                  type="number"
                  min={1}
                  required
                  value={form.totalSeats}
                  onChange={(e) => setForm({ ...form, totalSeats: e.target.value })}
                />
              </div>
              <div className="field">
                <label>{t('Available seats')}</label>
                <input
                  type="number"
                  min={0}
                  value={form.availableSeats}
                  onChange={(e) => setForm({ ...form, availableSeats: e.target.value })}
                />
              </div>
              <div className="field">
                <label>{t('Source')}</label>
                <input required value={form.source} onChange={(e) => setForm({ ...form, source: e.target.value })} />
              </div>
              <div className="field">
                <label>{t('Destination')}</label>
                <input
                  required
                  value={form.destination}
                  onChange={(e) => setForm({ ...form, destination: e.target.value })}
                />
              </div>
              <div className="field">
                <label>{t('Travel date')}</label>
                <input
                  type="date"
                  required
                  min={today}
                  value={form.travelDate}
                  onChange={(e) => setForm({ ...form, travelDate: e.target.value })}
                />
              </div>
              <div className="field">
                <label>{t('Boarding time')}</label>
                <input
                  type="time"
                  value={form.boardingTime}
                  onChange={(e) => setForm({ ...form, boardingTime: e.target.value })}
                />
              </div>
              <div className="field">
                <label>{t('Arrival time')}</label>
                <input
                  type="time"
                  value={form.arrivalTime}
                  onChange={(e) => setForm({ ...form, arrivalTime: e.target.value })}
                />
              </div>
              <div className="field">
                <label>{t('Fare')}</label>
                <input
                  type="number"
                  min={0}
                  step="0.01"
                  required
                  value={form.fare}
                  onChange={(e) => setForm({ ...form, fare: e.target.value })}
                />
              </div>
              <div className="field">
                <label>{t('Driver name')}</label>
                <input value={form.driverName} onChange={(e) => setForm({ ...form, driverName: e.target.value })} />
              </div>
              <div className="field">
                <label>{t('Driver mobile')}</label>
                <input
                  value={form.driverMobile}
                  onChange={(e) => setForm({ ...form, driverMobile: e.target.value })}
                />
              </div>
              <div className="field">
                <label>{t('Rating')}</label>
                <input
                  type="number"
                  min={0}
                  max={5}
                  step="0.1"
                  value={form.rating}
                  onChange={(e) => setForm({ ...form, rating: e.target.value })}
                />
              </div>
              <div className="field checkbox-field">
                <input
                  type="checkbox"
                  id="ac"
                  checked={form.ac}
                  onChange={(e) => setForm({ ...form, ac: e.target.checked })}
                />
                <label htmlFor="ac" style={{ textTransform: 'none' }}>
                  {t('AC')}
                </label>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button className="btn btn-primary" type="submit" disabled={submitting}>
                {submitting ? t('Saving…') : editingId ? t('Save changes') : t('Add bus')}
              </button>
              <button type="button" className="btn btn-outline" onClick={() => setShowForm(false)}>
                {t('Cancel edit')}
              </button>
            </div>
          </form>
        </div>
      )}

      {loading ? (
        <div className="loading-row">{t('Loading fleet…')}</div>
      ) : (
        <div className="table-wrap mt-12">
          <table>
            <thead>
              <tr>
                <th>{t('Bus')}</th>
                <th>{t('Route')}</th>
                <th>{t('Travel date')}</th>
                <th>{t('Timing')}</th>
                <th>{t('Seats')}</th>
                <th>{t('Fare')}</th>
                <th>{t('Type')}</th>
                <th>{t('Actions')}</th>
              </tr>
            </thead>
            <tbody>
              {buses.map((bus) => (
                <tr key={bus.busId}>
                  <td>
                    {bus.busName}
                    <br />
                    <span style={{ color: 'var(--slate-light)', fontSize: '0.8rem' }}>{bus.busNumber}</span>
                  </td>
                  <td>
                    {bus.source} &rarr; {bus.destination}
                  </td>
                  <td>{formatDate(bus.travelDate)}</td>
                  <td>
                    {formatTime(bus.boardingTime)} &rarr; {formatTime(bus.arrivalTime)}
                  </td>
                  <td>
                    {bus.availableSeats}/{bus.totalSeats}
                  </td>
                  <td>{formatCurrency(bus.fare)}</td>
                  <td>{t(titleCase(bus.busType))}</td>
                  <td>
                    <div className="table-actions">
                      <button className="btn btn-outline btn-sm" onClick={() => openEdit(bus)}>
                        {t('Edit')}
                      </button>
                      <button
                        className="btn btn-outline btn-sm"
                        onClick={() => handleSeats(bus.busId, bus.availableSeats)}
                      >
                        {t('Seats')}
                      </button>
                      <button className="btn btn-danger btn-sm" onClick={() => handleDelete(bus.busId)}>
                        {t('Delete')}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {buses.length === 0 && (
                <tr>
                  <td colSpan={8} style={{ textAlign: 'center', color: 'var(--slate-light)' }}>
                    {t('No buses added yet.')}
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
