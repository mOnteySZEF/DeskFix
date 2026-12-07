import type { ReactNode } from 'react'
import Logo from './Logo.tsx'
import './Layout.css'

interface LayoutProps {
  children: ReactNode
  onLogoClick: () => void
}

export default function Layout({ children, onLogoClick }: LayoutProps) {
  return (
    <div className="page">
      <main className="card">
        <header className="card__header">
          <button type="button" className="card__logo" onClick={onLogoClick} title="Strona główna">
            <Logo />
          </button>
        </header>
        <div className="card__content">{children}</div>
      </main>
    </div>
  )
}
