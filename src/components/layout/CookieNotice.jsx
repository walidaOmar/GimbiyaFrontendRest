import { useState } from 'react'
import { Link } from 'react-router-dom'

export function CookieNotice() {
  const [visible, setVisible] = useState(() => localStorage.getItem('gimbiya-cookie-choice') !== 'accepted')
  if (!visible) return null

  const accept = () => {
    localStorage.setItem('gimbiya-cookie-choice', 'accepted')
    setVisible(false)
  }

  return (
    <aside aria-label="Cookie notice" className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-xl rounded-card border border-border bg-surface p-4 shadow-card">
      <p className="text-sm text-text-p">We use essential cookies and local storage to keep the site working securely.</p>
      <p className="mt-1 text-xs text-text-m">Optional cookies may be used only when announced. <Link className="text-brass hover:underline" to="/cookies">Cookie policy</Link></p>
      <div className="mt-3 flex justify-end">
        <button type="button" className="btn btn-primary btn-sm" onClick={accept}>Accept essential cookies</button>
      </div>
    </aside>
  )
}
