import { Route, Routes } from 'react-router-dom'
import { PrivateRoute } from './components/PrivateRoute'
import PublicLayout from './components/layout/PublicLayout'
import DashboardLayout from './components/layout/DashboardLayout'
import Landing from './pages/Landing'
import Connexion from './pages/Connexion'
import Inscription from './pages/Inscription'
import Catalogue from './pages/Catalogue'
import CoursDetail from './pages/CoursDetail'
import Blog from './pages/Blog'
import Contact from './pages/Contact'
import DashboardHome from './pages/dashboard/DashboardHome'
import MesCours from './pages/dashboard/MesCours'
import FormateurCours from './pages/dashboard/FormateurCours'
import AdminDashboard from './pages/dashboard/AdminDashboard'

const TOUS_LES_ROLES = ['APPRENANT', 'FORMATEUR', 'ADMIN', 'SUPER_ADMIN']

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Landing />} />
          <Route path="/connexion" element={<Connexion />} />
          <Route path="/inscription" element={<Inscription />} />
          <Route path="/catalogue" element={<Catalogue />} />
          <Route path="/cours/:id" element={<CoursDetail />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />
        </Route>

        <Route path="/dashboard" element={<PrivateRoute allowedRoles={TOUS_LES_ROLES} />}>
          <Route element={<DashboardLayout />}>
            <Route index element={<DashboardHome />} />

            <Route element={<PrivateRoute allowedRoles={['APPRENANT']} />}>
              <Route path="mes-cours" element={<MesCours />} />
            </Route>

            <Route element={<PrivateRoute allowedRoles={['FORMATEUR']} />}>
              <Route path="formateur/cours" element={<FormateurCours />} />
            </Route>

            <Route element={<PrivateRoute allowedRoles={['ADMIN']} />}>
              <Route path="admin" element={<AdminDashboard />} />
            </Route>
          </Route>
        </Route>
      </Routes>
    </div>
  )
}

export default App
