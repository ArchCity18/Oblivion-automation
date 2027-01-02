import React, { Component, type ReactNode } from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './tokens.css'
import './base.css'
import './sections.css'

// If anything fails at runtime, visitors still get contact details
// instead of a blank page.
class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() {
    if (!this.state.failed) return this.props.children
    return (
      <div style={{ maxWidth: 640, margin: '48px auto', padding: '0 24px', fontFamily: 'Arial, Helvetica, sans-serif', color: '#172f42', lineHeight: 1.6 }}>
        <p style={{ fontFamily: "Georgia, 'Times New Roman', serif", fontWeight: 400, fontSize: '2em', margin: '.67em 0' }}>Oblivion Automation</p>
        <p>Something went wrong loading this page. You can still reach us directly:</p>
        <p>
          <strong>WhatsApp:</strong> <a href="https://wa.me/233505121863">+233 50 512 1863</a><br />
          <strong>Email:</strong> <a href="mailto:obilivionautomation@gmail.com">obilivionautomation@gmail.com</a>
        </p>
      </div>
    )
  }
}

const rootEl = document.getElementById('root')!
const app = (
  <React.StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </React.StrictMode>
)
// Production HTML is prerendered at build time; hydrate it. In dev the
// root is empty, so render normally.
if (rootEl.hasChildNodes()) {
  ReactDOM.hydrateRoot(rootEl, app)
} else {
  ReactDOM.createRoot(rootEl).render(app)
}
