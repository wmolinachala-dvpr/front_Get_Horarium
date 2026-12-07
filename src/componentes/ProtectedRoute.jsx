import { Navigate, useLocation } from "react-router"
import { useApp } from "../contex/AppContext"

export default function ProtectedRoute({ role: allowedRole, children }) {
  const { currentUser, role } = useApp()
  const location = useLocation()

  if (!currentUser || !role) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />
  }

  if (role !== allowedRole) {
    return <Navigate to={`/${role}`} replace />
  }

  return children
}
