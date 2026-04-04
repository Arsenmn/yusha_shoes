import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { isAdminAuthenticated } from '../../utils/auth'

function ProtectedRoute() {
  const location = useLocation()

  if (!isAdminAuthenticated()) {
    return <Navigate replace to="/admin/login" state={{ from: location.pathname }} />
  }

  return <Outlet />
}

export default ProtectedRoute
