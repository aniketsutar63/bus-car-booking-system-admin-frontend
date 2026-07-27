import { useEffect, useState } from 'react'
import { getAllCars, addCar, updateCar, deleteCar } from '../../api/carApi'
import { useLanguage } from '../../context/LanguageContext'
import { formatCurrency, formatTime, formatDate, titleCase, extractErrorMessage } from '../../utils/format'

const today = new Date().toISOString().slice(0, 10)

const emptyForm = {
  carName: '',
  carNumber: '',
  carType: 'SEDAN',
  driverName: '',
  driverMobile: '',
  boardingPoint: '',
  droppingPoint: '',
  travelDate: today,
  boardingTime: '09:00',
  seats: 4,
  ac: true,
  pricePerKm: '',
  availability: true,
}

export default function AdminCars() {
  const [cars, setCars] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [submitting, setSubmitting] = useState(false)
  const { t } = useLanguage()

  const load = () => {
    setLoading(true)
    getAllCars()
      .then(({ data }) => setCars(data || []))
      .catch((err) => setError(extractErrorMessage(err)))
      .finally(() => setLoading(false))
  }

  useEffect(load, [])

  const openAdd = () => {
    setForm(emptyForm)
    setEditingId(null)
    setShowForm(true)
  }

  const openEdit = (car) => {
    setForm({
      carName: car.carName || '',
      carNumber: car.carNumber || '',
      carType: car.carType || 'SEDAN',
      driverName: car.driverName || '',
      driverMobile: '',
      boardingPoint: car.boardingPoint || '',
      droppingPoint: car.droppingPoint || '',
      travelDate: car.travelDate || today,
      boardingTime: car.boardingTime ? car.boardingTime.slice(0, 5) : '',
      seats: car.seats ?? '',
      ac: !!car.ac,
      pricePerKm: car.pricePerKm ?? '',
      availability: car.availability !== false,
    })
    setEditingId(car.carId)
    setShowForm(true)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setError('')
    try {
      const payload = {
        ...form,
        seats: Number(form.seats),
        pricePerKm: Number(form.pricePerKm),
        boardingTime: form.boardingTime ? `${form.boardingTime}:00` : null,
      }
      if (editingId) {
        await updateCar(editingId, payload)
      } else {
        await addCar(payload)
      }
      setShowForm(false)
      load()
    } catch (err) {
      setError(extractErrorMessage(err))
    } finally {
      setSubmitting(false)
    }
  }

  const handleDelete = async (carId) => {
    if (!window.confirm(t('Delete this car?'))) return
    try {
      await deleteCar(carId)
      load()
    } catch (err) {
      setError(extractErrorMessage(err))
    }
  }

  return (
    <div>
      <div className="flex-between mt-12">
        <p className="section-sub" style={{ margin: 0 }}>
          {cars.length} {cars.length === 1 ? t(' car in your fleet') : t(' cars in your fleet')}
        </p>
        <button className="btn btn-primary" onClick={openAdd}>
          {t('+ Add Car')}
        </button>
      </div>

      {error && <div className="alert alert-error mt-12">{error}</div>}

      {showForm && (
        <div className="card mt-12">
          <h3 className="section-title" style={{ fontSize: '1.05rem' }}>
            {editingId ? t('Edit Car') : t('Add Car')}
          </h3>
          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="field">
                <label>{t('Car name')}</label>
                <input required value={form.carName} onChange={(e) => setForm({ ...form, carName: e.target.value })} />
              </div>
              <div className="field">
                <label>{t('Car number')}</label>
                <input
                  required
                  value={form.carNumber}
                  onChange={(e) => setForm({ ...form, carNumber: e.target.value })}
                />
              </div>
              <div className="field">
                <label>{t('Car type')}</label>
                <select value={form.carType} onChange={(e) => setForm({ ...form, carType: e.target.value })}>
                  <option value="HATCHBACK">{t('Hatchback')}</option>
                  <option value="SEDAN">{t('Sedan')}</option>
                  <option value="SUV">{t('SUV')}</option>
                  <option value="LUXURY">{t('Luxury')}</option>
                </select>
              </div>
              <div className="field">
                <label>{t('Boarding point')}</label>
                <input
                  required
                  placeholder="e.g. Pune"
                  value={form.boardingPoint}
                  onChange={(e) => setForm({ ...form, boardingPoint: e.target.value })}
                />
              </div>
              <div className="field">
                <label>{t('Dropping point')}</label>
                <input
                  required
                  placeholder="e.g. Mumbai"
                  value={form.droppingPoint}
                  onChange={(e) => setForm({ ...form, droppingPoint: e.target.value })}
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
                <label>{t('Seats')}</label>
                <input
                  type="number"
                  min={1}
                  required
                  value={form.seats}
                  onChange={(e) => setForm({ ...form, seats: e.target.value })}
                />
              </div>
              <div className="field">
                <label>{t('Price per km')}</label>
                <input
                  type="number"
                  min={0}
                  step="0.01"
                  required
                  value={form.pricePerKm}
                  onChange={(e) => setForm({ ...form, pricePerKm: e.target.value })}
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
              <div className="field checkbox-field">
                <input
                  type="checkbox"
                  id="carAc"
                  checked={form.ac}
                  onChange={(e) => setForm({ ...form, ac: e.target.checked })}
                />
                <label htmlFor="carAc" style={{ textTransform: 'none' }}>
                  {t('AC')}
                </label>
              </div>
              <div className="field checkbox-field">
                <input
                  type="checkbox"
                  id="carAvail"
                  checked={form.availability}
                  onChange={(e) => setForm({ ...form, availability: e.target.checked })}
                />
                <label htmlFor="carAvail" style={{ textTransform: 'none' }}>
                  {t('Available for booking')}
                </label>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button className="btn btn-primary" type="submit" disabled={submitting}>
                {submitting ? t('Saving…') : editingId ? t('Save changes') : t('Add car')}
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
                <th>{t('Car')}</th>
                <th>{t('Type')}</th>
                <th>{t('Route')}</th>
                <th>{t('Travel date')}</th>
                <th>{t('Seats')}</th>
                <th>{t('Price/km')}</th>
                <th>{t('Available')}</th>
                <th>{t('Actions')}</th>
              </tr>
            </thead>
            <tbody>
              {cars.map((car) => (
                <tr key={car.carId}>
                  <td>
                    {car.carName}
                    <br />
                    <span style={{ color: 'var(--slate-light)', fontSize: '0.8rem' }}>{car.carNumber}</span>
                  </td>
                  <td>{t(titleCase(car.carType))}</td>
                  <td>
                    {car.boardingPoint} &rarr; {car.droppingPoint}
                  </td>
                  <td>
                    {formatDate(car.travelDate)}
                    {car.boardingTime ? ` · ${formatTime(car.boardingTime)}` : ''}
                  </td>
                  <td>{car.seats}</td>
                  <td>{formatCurrency(car.pricePerKm)}</td>
                  <td>{car.availability === false ? t('No') : t('Yes')}</td>
                  <td>
                    <div className="table-actions">
                      <button className="btn btn-outline btn-sm" onClick={() => openEdit(car)}>
                        {t('Edit')}
                      </button>
                      <button className="btn btn-danger btn-sm" onClick={() => handleDelete(car.carId)}>
                        {t('Delete')}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {cars.length === 0 && (
                <tr>
                  <td colSpan={8} style={{ textAlign: 'center', color: 'var(--slate-light)' }}>
                    {t('No cars added yet.')}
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
