import { useState } from 'react'

export default function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="app">
      <header>
        <div className="logo">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2" />
            <line x1="12" y1="22" x2="12" y2="15.5" />
            <polyline points="22 8.5 12 15.5 2 8.5" />
          </svg>
        </div>
        <h1>React + Vite</h1>
        <p className="subtitle">Deployed with <a href="https://deployink.com" target="_blank" rel="noopener noreferrer">Ink</a></p>
      </header>

      <main>
        <div className="card">
          <button onClick={() => setCount((c) => c + 1)}>
            Count is {count}
          </button>
          <p className="hint">Click the button to test interactivity</p>
        </div>

        <div className="links">
          <a href="https://react.dev" target="_blank" rel="noopener noreferrer">React Docs</a>
          <a href="https://vite.dev" target="_blank" rel="noopener noreferrer">Vite Docs</a>
          <a href="https://docs.deployink.com" target="_blank" rel="noopener noreferrer">Ink Docs</a>
        </div>
      </main>
    </div>
  )
}
