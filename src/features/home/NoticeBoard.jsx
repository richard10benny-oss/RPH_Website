import { useState } from 'react'
import { can } from '../../auth/roles'
import { useAuth } from '../../auth/useAuth'
import Icon from '../../components/Icon'
import Pills from '../../components/Pills'
import { NOTICE_CATEGORIES } from '../../data/home'
import { deleteRow, useTable } from '../../lib/useTable'
import NoticeComposer from './NoticeComposer'

const DOT = {
  General: 'var(--brick)',
  Events: 'var(--gold)',
  Academics: 'var(--maroon)',
  Mess: 'var(--orange)',
  Maintenance: 'var(--ember)',
}

const DAY = new Intl.DateTimeFormat('en-IN', { day: '2-digit' })
const MONTH = new Intl.DateTimeFormat('en-IN', { month: 'short' })

export default function NoticeBoard() {
  const { user } = useAuth()
  const manage = can(user, 'notices.manage')
  const [category, setCategory] = useState('All')
  const [editing, setEditing] = useState(null)
  const { rows, loading, error, reload } = useTable('notices', { order: 'published_at', ascending: false })

  const shown = rows.filter((n) => category === 'All' || n.category === category)

  const remove = async (id) => {
    const { error: err } = await deleteRow('notices', id)
    if (!err) reload()
  }

  return (
    <div>
      <div className="section-head">
        <div className="head-with-icon">
          <Icon name="megaphone" size={28} />
          <div>
            <h2>Notice Board</h2>
            <p>Stay updated with the latest announcements and events.</p>
          </div>
        </div>
        {manage && (
          <button type="button" className="btn btn--small" onClick={() => setEditing({})}>
            <Icon name="plus" size={14} /> Post a notice
          </button>
        )}
      </div>

      <Pills options={NOTICE_CATEGORIES} value={category} onChange={setCategory} label="Notice category" />

      {error && <p className="form-error" role="alert">Could not load notices: {error}</p>}

      <ul className="notices">
        {shown.map((n) => {
          const when = new Date(n.published_at)
          return (
            <li key={n.id} className={`notice card${manage ? ' notice--managed' : ''}`}>
              <span className="notice__date">
                <strong>{DAY.format(when)}</strong>
                {MONTH.format(when)}
              </span>
              <span className="notice__dot" style={{ background: DOT[n.category] }} title={n.category} />
              <div className="notice__body">
                <h4>{n.title}</h4>
                <p className="muted small">{n.body}</p>
              </div>
              <span className="chip">{n.category}</span>
              {manage && (
                <span className="notice__tools">
                  <button type="button" className="icon-btn" onClick={() => setEditing(n)} aria-label={`Edit ${n.title}`}>
                    <Icon name="pencil" size={15} />
                  </button>
                  <button type="button" className="icon-btn" onClick={() => remove(n.id)} aria-label={`Delete ${n.title}`}>
                    <Icon name="trash" size={15} />
                  </button>
                </span>
              )}
            </li>
          )
        })}

        {!loading && shown.length === 0 && (
          <li className="empty">
            {rows.length === 0 ? 'No notices yet.' : 'No notices in this category.'}
          </li>
        )}
        {loading && <li className="empty">Loading notices…</li>}
      </ul>

      {editing && (
        <NoticeComposer
          notice={editing.id ? editing : null}
          onClose={() => setEditing(null)}
          onSaved={() => {
            setEditing(null)
            reload()
          }}
        />
      )}
    </div>
  )
}
