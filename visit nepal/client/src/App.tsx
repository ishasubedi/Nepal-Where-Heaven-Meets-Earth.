import { Routes, Route } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import DestinationDetailPage from './pages/DestinationDetailPage'
import SearchPage from './pages/SearchPage'
import LoginPage from './pages/auth/LoginPage'
import RegisterPage from './pages/auth/RegisterPage'
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage'
import ResetPasswordPage from './pages/auth/ResetPasswordPage'
import BookingPage from './pages/BookingPage'
import MyBookingsPage from './pages/MyBookingsPage'
import AdminDashboardPage from './pages/admin/AdminDashboardPage'
import AdminDestinationsPage from './pages/admin/AdminDestinationsPage'
import AdminBookingsPage from './pages/admin/AdminBookingsPage'
import AdminUsersPage from './pages/admin/AdminUsersPage'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/destinations/:slug" element={<DestinationDetailPage />} />
      <Route path="/destinations/:slug/book" element={<BookingPage />} />
      <Route path="/search" element={<SearchPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/reset-password/:token" element={<ResetPasswordPage />} />
      <Route path="/account/bookings" element={<MyBookingsPage />} />
      <Route path="/admin" element={<AdminDashboardPage />} />
      <Route path="/admin/destinations" element={<AdminDestinationsPage />} />
      <Route path="/admin/bookings" element={<AdminBookingsPage />} />
      <Route path="/admin/users" element={<AdminUsersPage />} />
    </Routes>
  )
}
