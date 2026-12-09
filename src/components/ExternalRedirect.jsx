import { useEffect } from 'react'

// Sends an in-app path to an external URL. Used so links and bookmarks to the
// old in-app complaint pages land on the Google Form instead of a 404.
//
// `replace` keeps the dead route out of history, so Back returns to the site
// rather than bouncing the visitor straight out again.
export default function ExternalRedirect({ to, label = 'the form' }) {
  useEffect(() => {
    window.location.replace(to)
  }, [to])

  return (
    <div className="container section">
      <p>
        Taking you to {label}. If nothing happens,{' '}
        <a href={to} target="_blank" rel="noopener noreferrer">
          open it here
        </a>
        .
      </p>
    </div>
  )
}
