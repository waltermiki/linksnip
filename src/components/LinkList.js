import React, { useState } from 'react'
import styles from './LinkList.module.css'

function LinkList({ links, onDelete, onClickLink }) {
  const [copied, setCopied] = useState(null)

  const copy = (code) => {
    const shortUrl = `${window.location.origin}/#${code}`
    navigator.clipboard.writeText(shortUrl).catch(() => {})
    setCopied(code)
    setTimeout(() => setCopied(null), 2000)
  }

  if (links.length === 0) {
    return <p className={styles.empty}>No links yet. Shorten something above.</p>
  }

  return (
    <div className={styles.list}>
      {links.map(link => (
        <div key={link.id} className={styles.item}>
          <div className={styles.info}>
            <a
              href={link.url}
              target="_blank"
              rel="noreferrer"
              className={styles.code}
              onClick={() => onClickLink(link.id)}
            >
              /{link.code}
            </a>
            <span className={styles.original} title={link.url}>
              {link.url.length > 55 ? link.url.slice(0, 55) + '...' : link.url}
            </span>
          </div>

          <div className={styles.actions}>
            <span className={styles.clicks}>{link.clicks} clicks</span>
            <button className={styles.copyBtn} onClick={() => copy(link.code)}>
              {copied === link.code ? 'Copied!' : 'Copy'}
            </button>
            <button className={styles.deleteBtn} onClick={() => onDelete(link.id)}>
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default LinkList
