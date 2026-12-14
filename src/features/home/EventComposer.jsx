import { useState } from 'react'
import Modal from '../../components/Modal'
import { useAuth } from '../../auth/useAuth'
import { insertRow } from '../../lib/useTable'

export default function EventComposer({ date, onClose, onSaved }) {
  const { user } = useAuth()
  // Lazy initialiser: reading the clock during render would give an
  // unstable value on re-render.
  const [when, setWhen] = useState(() => date ?? new Date().toISOString().slice(0, 10))
  const [title, setTitle] = useState('')
  const [place, setPlace] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    if (!title.trim()) {
      setError('An event needs a title.')
      return
    }
    setBusy(true)
    setError('')
    const { error: err } = await insertRow('events', {
      date: when,
      title: title.trim(),
      place: place.trim() || null,
      author_id: user.id,
    })
    setBusy(false)
    if (err) setError(err)
    else onSaved()
  }

  return (
    <Modal onClose={onClose} label="Add a hall event">
      <form className="modal__body stack" onSubmit={submit}>
        <h2>Add a hall event</h2>

        <label htmlFor="event-date">Date</label>
        <input id="event-date" type="date" value={when} onChange={(e) => setWhen(e.target.value)} />

        <label htmlFor="event-title">Event</label>
        <input
          id="event-title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          maxLength={200}
          placeholder="Inter-hall football final"
        />

        <label htmlFor="event-place">Place <span className="muted small">(optional)</span></label>
        <input
          id="event-place"
          value={place}
          onChange={(e) => setPlace(e.target.value)}
          maxLength={200}
          placeholder="Hall ground"
        />

        {error && <p className="form-error" role="alert">{error}</p>}

        <div className="modal__actions">
          <button type="button" className="btn btn--outline btn--small" onClick={onClose}>Cancel</button>
          <button type="submit" className="btn btn--small" disabled={busy}>
            {busy ? 'Saving…' : 'Add event'}
          </button>
        </div>
      </form>
    </Modal>
  )
}
