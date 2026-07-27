import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import { RequireAdmin } from './components/ProtectedRoute'
import { useLanguage } from './context/LanguageContext'

import Login from './pages/Login'
import AdminRegister from './pages/AdminRegister'
import AdminDashboard from './pages/AdminDashboard'
import NotFound from './pages/NotFound'

export default function App() {
  const { t } = useLanguage()
  return (
    <div className="app-shell">
      <Navbar />
      <main className="app-main">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<AdminRegister />} />

          <Route
            path="/"
            element={
              <RequireAdmin>
                <AdminDashboard />
              </RequireAdmin>
            }
          />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer className="footer">{t('Waypoint Operator Console · Fleet Management')}</footer>
    </div>
  )
}
