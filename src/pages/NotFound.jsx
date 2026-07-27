import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'

export default function NotFound() {
  const { t } = useLanguage()
  return (
    <div className="container page-section">
      <div className="empty-state">
        <div className="empty-state-mark">404</div>
        <p>{t("This route doesn't exist on the board.")}</p>
        <Link className="btn btn-primary" to="/">
          {t('Back to search')}
        </Link>
      </div>
    </div>
  )
}
