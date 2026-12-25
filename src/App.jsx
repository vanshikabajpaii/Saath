import { BrowserRouter, Routes, Route } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import LandingPage from './pages/LandingPage'
import DemoPage from './pages/DemoPage'
import IncidentPage from './pages/IncidentPage'
import ResponderPage from './pages/ResponderPage'
import ProfilePage from './pages/ProfilePage'
import FacilitiesPage from './pages/FacilitiesPage'
import NotFoundPage from './pages/NotFoundPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/demo" element={<DemoPage />} />
          <Route path="/incident/:id" element={<IncidentPage />} />
          <Route path="/responder" element={<ResponderPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/facilities" element={<FacilitiesPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
