import { useState } from 'react'
import Modal from '../../components/Modal'
import { useAuth } from '../../auth/useAuth'
import { NOTICE_CATEGORIES } from '../../data/home'
import { insertRow, updateRow } from '../../lib/useTable'

// Categories minus the "All" filter pill, which is not a real category.
const CATEGORIES = NOTICE_CATEGORIES.filter((c) => c !== 'All')

export default function NoticeComposer({ notice, onClose, onSaved }) {
  const { user } = useAuth()
  const [category, setCategory] = useState(notice?.category ?? CATEGORIES[0])
  const [title, setTitle] = useState(notice?.title ?? '')
  const [body, setBody] = useState(notice?.body ?? '')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    if (!title.trim() || !body.trim()) {
      setError('A notice needs both a title and a message.')
      return
    }
    setBusy(true)
    setError('')

    // author_id is set from the signed-in user. The database policy checks it
    // matches auth.uid(), so a notice cannot be posted in someone else's name.
    const { error: err } = notice
      ? await updateRow('notices', notice.id, { category, title: title.trim(), body: body.trim() })
      : await insertRow('notices', { category, title: title.trim(), body: body.trim(), author_id: user.id })

    setBusy(false)
    if (err) setError(err)
    else onSaved()
  }

  return (
    <Modal onClose={onClose} label={notice ? 'Edit notice' : 'Post a notice'}>
      <form className="modal__body stack" onSubmit={submit}>
        <h2>{notice ? 'Edit notice' : 'Post a notice'}</h2>

        <label htmlFor="notice-category">Category</label>
        <select id="notice-category" value={category} onChange={(e) => setCategory(e.target.value)}>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        <label htmlFor="notice-title">Title</label>
        <input
          id="notice-title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          maxLength={200}
          placeholder="Hall meeting on Friday"
        />

        <label htmlFor="notice-body">Message</label>
        <textarea
          id="notice-body"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          rows={5}
          maxLength={4000}
          placeholder="Common room, 7pm. All residents are expected to attend."
        />

        {error && <p className="form-error" role="alert">{error}</p>}

        <div className="modal__actions">
          <button type="button" className="btn btn--outline btn--small" onClick={onClose}>Cancel</button>
          <button type="submit" className="btn btn--small" disabled={busy}>
            {busy ? 'Saving…' : notice ? 'Save changes' : 'Post notice'}
          </button>
        </div>
      </form>
    </Modal>
  )
}
