import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { LANDING_PATH } from '../auth/roles'
import { useAuth } from '../auth/useAuth'
import Icon from '../components/Icon'
import Logo from '../components/Logo'
import { img } from '../data/images'
import { SITE } from '../data/site'
import './Login.css'

// Supabase reports OAuth failures back on the redirect, in the query string or
// the hash depending on the stage that failed. The signup trigger's rejection
// of a non-institute address arrives here as a server_error, so it is caught
// and rephrased rather than shown raw.
function oauthError() {
  const fromQuery = new URLSearchParams(window.location.search)
  const fromHash = new URLSearchParams(window.location.hash.replace(/^#/, ''))
  const code = fromQuery.get('error') ?? fromHash.get('error')
  if (!code) return ''

  const detail = (fromQuery.get('error_description') ?? fromHash.get('error_description') ?? '').toLowerCase()
  if (detail.includes('kharagpur') || detail.includes('limited')) {
    return 'That account is not an IIT Kharagpur address. Please sign in with your institute Google account.'
  }
  if (code === 'access_denied') return 'Sign-in was cancelled.'
  return 'Sign-in did not complete. Please try again.'
}

export default function Login() {
  const { user, loading, error, setError, signIn, loginAvailable } = useAuth()
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    const message = oauthError()
    if (message) {
      setError(message)
      // Clear the error params so a refresh does not re-show a stale message.
      window.history.replaceState({}, '', '/login')
    }
  }, [setError])

  if (user) return <Navigate to={LANDING_PATH} replace />

  const start = async () => {
    setBusy(true)
    await signIn()
    setBusy(false)
  }

  return (
    <section className="login">
      <div className="login__visual">
        <img src={img('rp-hall')} alt="" className="login__bg kenburns" />
        <div className="login__visual-body">
          <Logo size={84} className="login__logo rise" />
          <p className="login__hall rise" style={{ '--i': 1 }}>{SITE.name}</p>
          <p className="login__inst rise" style={{ '--i': 2 }}>{SITE.institute}</p>
          <span className="login__rule rise" style={{ '--i': 3 }} />
          <p className="login__motto rise" style={{ '--i': 4 }}>
            {SITE.motto}
            <span className="hindi">{SITE.mottoHindi}</span>
          </p>
        </div>
      </div>

      <div className="login__panel">
        <div className="login__form rise" style={{ '--i': 1 }}>
          <h1>Log in</h1>
          <p className="muted">
            Sign in with your IIT Kharagpur Google account. Residents, hall council and the warden
            all use the same button.
          </p>

          {!loginAvailable && <p className="pending">Sign-in is not configured on this build yet.</p>}

          {error && <p className="form-error login__error" role="alert">{error}</p>}

          <button
            type="button"
            className="btn login__google"
            onClick={start}
            disabled={!loginAvailable || busy || loading}
          >
            <Icon name="mail" size={17} />
            {busy ? 'Opening Google…' : 'Continue with Google'}
          </button>

          <p className="muted login__note">
            You do not need an account to read notices, browse the gallery or file a complaint.
          </p>
        </div>
      </div>
    </section>
  )
}
