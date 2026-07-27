export function formatCurrency(value) {
  if (value === null || value === undefined) return '—'
  return `₹${Number(value).toLocaleString('en-IN', { maximumFractionDigits: 2 })}`
}

export function formatTime(t) {
  if (!t) return '—'
  // LocalTime comes back as HH:mm:ss
  return t.slice(0, 5)
}

export function formatDate(d) {
  if (!d) return '—'
  const date = new Date(d)
  if (Number.isNaN(date.getTime())) return d
  return date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
}

export function formatDateTime(dt) {
  if (!dt) return '—'
  const date = new Date(dt)
  if (Number.isNaN(date.getTime())) return dt
  return date.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function titleCase(str) {
  if (!str) return ''
  return str
    .toString()
    .toLowerCase()
    .split('_')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ')
}

export function extractErrorMessage(err) {
  const data = err?.response?.data
  if (!data) return err?.message || 'Something went wrong. Please try again.'
  if (typeof data === 'string') return data
  if (data.message) return data.message
  if (data.errors && typeof data.errors === 'object') {
    const first = Object.values(data.errors)[0]
    if (first) return Array.isArray(first) ? first[0] : first
  }
  return 'Something went wrong. Please try again.'
}
