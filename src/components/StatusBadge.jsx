import { titleCase } from '../utils/format'
import { useLanguage } from '../context/LanguageContext'

export default function StatusBadge({ status }) {
  const { t } = useLanguage()
  if (!status) return null
  const cls = `badge badge-${status.toLowerCase()}`
  return <span className={cls}>{t(titleCase(status))}</span>
}
