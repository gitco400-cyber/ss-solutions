import { useEffect, useLayoutEffect, useState } from 'react'
import App from './App.jsx'
import AdminApp from './components/AdminApp.jsx'
import ProjectDetails from './components/ProjectDetails.jsx'

function Root() {
  const [route, setRoute] = useState(() => window.location.hash)
  const adminRoute = route.startsWith('#/admin')
  const projectMatch = route.match(/^#\/projects\/([a-z0-9-]+)/i)

  useEffect(() => {
    try {
      for (const key of ['ss-solutions-visitor-owner-token', 'ss-solutions-first-visit', 'ss-solutions-location-consent']) {
        window.localStorage.removeItem(key)
      }
    } catch { /* Storage may be unavailable. */ }
  }, [])

  useLayoutEffect(() => {
    if (!projectMatch) return
    // Hash navigation can preserve the previous page's scroll offset.
    // Reset before the project page paints so every detail page starts at the top.
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    document.documentElement.scrollTop = 0
    document.body.scrollTop = 0
    requestAnimationFrame(() => window.scrollTo({ top: 0, left: 0, behavior: 'instant' }))
  }, [route])

  useEffect(() => {
    const handleHashChange = () => setRoute(window.location.hash)
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  useEffect(() => {
    let theme = 'dark'
    if (!adminRoute) {
      try { theme = window.localStorage.getItem('ss-solutions-theme') === 'light' ? 'light' : 'dark' }
      catch { theme = 'dark' }
    }
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'light' ? '#f4f5f3' : '#080a0b')
  }, [adminRoute])

  if (adminRoute) return <AdminApp />
  if (projectMatch) return <ProjectDetails projectId={projectMatch[1]} />
  return <App />
}

export default Root