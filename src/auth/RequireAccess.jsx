import { Navigate } from 'react-router-dom'
import { can } from './roles'
import { useAuth } from './useAuth'
import Forbidden from '../pages/Forbidden'

export default function RequireAccess({ permission, children }) {
  const { user, loading } = useAuth()

  // Session restoration is asynchronous. Redirecting while it is in flight
  // would throw a signed-in user out to /login on every refresh.
  if (loading) {
    return (
      <div className="container section">
        <p className="muted">Checking your session…</p>
      </div>
    )
  }

  if (!user) return <Navigate to="/login" replace />
  if (!can(user, permission)) return <Forbidden />
  return children
}
