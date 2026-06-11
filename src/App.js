import React, { useState, useEffect } from 'react'
import LinkForm from './components/LinkForm'
import LinkList from './components/LinkList'
import { loadLinks, saveLinks } from './utils'
import styles from './App.module.css'

function App() {
  const [links, setLinks] = useState(() => loadLinks())

  useEffect(() => {
    saveLinks(links)
  }, [links])

  const handleCreate = (link) => {
    setLinks(prev => [link, ...prev])
  }

  const handleDelete = (id) => {
    setLinks(prev => prev.filter(l => l.id !== id))
  }

  const handleClick = (id) => {
    setLinks(prev =>
      prev.map(l => l.id === id ? { ...l, clicks: l.clicks + 1 } : l)
    )
  }

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <h1>LinkSnip</h1>
        <p>Shorten your links, track your clicks</p>
      </header>
      <main className={styles.main}>
        <LinkForm links={links} onCreate={handleCreate} />
        <LinkList links={links} onDelete={handleDelete} onClickLink={handleClick} />
      </main>
    </div>
  )
}

export default App
