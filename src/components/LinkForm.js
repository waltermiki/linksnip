import React, { useState } from 'react'
import { generateCode } from '../utils'
import styles from './LinkForm.module.css'

function LinkForm({ links, onCreate }) {
  const [url, setUrl] = useState('')
  const [customCode, setCustomCode] = useState('')
  const [showAdvanced, setShowAdvanced] = useState(false)
  const [error, setError] = useState(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    setError(null)

    if (!url.startsWith('http://') && !url.startsWith('https://')) {
      setError('URL must start with http:// or https://')
      return
    }

    const code = customCode.trim() || generateCode()

    const taken = links.some(l => l.code === code)
    if (taken) {
      setError('That code is already in use')
      return
    }

    onCreate({
      id: Date.now(),
      url,
      code,
      clicks: 0,
      createdAt: new Date().toISOString()
    })

    setUrl('')
    setCustomCode('')
    setShowAdvanced(false)
  }

  return (
    <div className={styles.wrapper}>
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.row}>
          <input
            type="text"
            placeholder="Paste your long URL here"
            value={url}
            onChange={e => setUrl(e.target.value)}
            className={styles.input}
            required
          />
          <button type="submit" className={styles.btn}>Shorten</button>
        </div>

        <button
          type="button"
          className={styles.toggle}
          onClick={() => setShowAdvanced(v => !v)}
        >
          {showAdvanced ? 'Hide options' : 'Custom code'}
        </button>

        {showAdvanced && (
          <input
            type="text"
            placeholder="e.g. my-link (optional)"
            value={customCode}
            onChange={e => setCustomCode(e.target.value)}
            className={styles.input}
            maxLength={20}
          />
        )}

        {error && <p className={styles.err}>{error}</p>}
      </form>
    </div>
  )
}

export default LinkForm
