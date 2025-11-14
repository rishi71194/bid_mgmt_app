import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom'
import DualLogin from './DualLogin'
import Dashboard from './pages/Dashboard'
import SupplierPortal from './pages/SupplierPortal'

function AppRoutes() {
  return (
    <Routes>
      <Route path='/' element={<DualLogin />} />
      <Route path='/dashboard' element={<Dashboard />} />
      <Route path='/supplier-portal' element={<SupplierPortal />} />
    </Routes>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}
