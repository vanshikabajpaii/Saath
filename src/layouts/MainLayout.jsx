import { Outlet } from 'react-router-dom'
import PrototypeBanner from '../components/layout/PrototypeBanner'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'

export default function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <PrototypeBanner />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
