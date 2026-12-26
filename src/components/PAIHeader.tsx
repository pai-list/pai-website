'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'

interface EndpointLink {
  label: string
  href: string
  external: boolean
}

interface LayerGroup {
  name: string
  color: string
  endpoints: EndpointLink[]
}

const LAYERS: LayerGroup[] = [
  {
    name: 'Identity',
    color: '#ec4899',
    endpoints: [
      { label: '/vai', href: 'https://axiomid.app/claim', external: true },
      { label: '/bye', href: 'https://axiomid.app', external: true },
    ],
  },
  {
    name: 'Agent',
    color: '#39FF14',
    endpoints: [{ label: '/try', href: 'https://axiomid.app/pai/try', external: true }],
  },
  {
    name: 'Market',
    color: '#f59e0b',
    endpoints: [
      { label: '/buy', href: 'https://skills.axiomid.app', external: true },
      { label: '/fly', href: 'https://travel.axiomid.app', external: true },
    ],
  },
  {
    name: 'Truth',
    color: '#ef4444',
    endpoints: [
      { label: '/new', href: 'https://axiomid.app/pai/new', external: true },
      { label: '/blg', href: 'https://axiomid.app/pai/blg', external: true },
    ],
  },
  {
    name: 'Trust',
    color: '#a855f7',
    endpoints: [{ label: '/hai', href: 'https://axiomid.app/leaderboard', external: true }],
  },
  {
    name: 'Alpha',
    color: '#ec4899',
    endpoints: [{ label: '/induct', href: 'https://axiomid.app/pai/induct', external: true }],
  },
  {
    name: 'Protocol',
    color: '#f7a41d',
    endpoints: [{ label: '/ppp', href: '/ppp', external: false }],
  },
]

export default function PAIHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className={`fixed top-0 inset-x-0 z-50 h-14 flex items-center justify-between px-6 transition-all duration-300 ${
      scrolled
        ? 'bg-[rgba(13,13,20,0.88)] border-b border-[rgba(255,255,255,0.06)] backdrop-blur-[20px]'
        : 'bg-transparent border-b border-transparent'
    }`}>
      {/* Logo */}
      <Link href="/" className="flex items-center gap-2 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#39FF14] rounded">
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="11" stroke="#39FF14" strokeWidth="2" />
          <path d="M12 6V18M6 12H18" stroke="#39FF14" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="12" cy="12" r="4" fill="#39FF14" />
        </svg>
        <span className="text-sm font-semibold tracking-tight text-white/90 group-hover:text-white transition-colors">
          PAI
        </span>
        <span className="text-[10px] font-mono text-[#39FF14] tracking-[0.15em] uppercase">
          البيت
        </span>
      </Link>

      {/* Desktop Nav — layers */}
      <nav className="hidden md:flex items-center gap-1" aria-label="PAI layers">
        {LAYERS.map((layer) => (
          <div key={layer.name} className="relative group/layer">
            <button
              type="button"
              className="px-2.5 py-1.5 text-[11px] font-mono text-white/60 hover:text-white/95 cursor-default transition-colors rounded-md hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#39FF14]"
              style={{ borderInlineStart: `2px solid ${layer.color}44`, paddingInlineStart: '10px' }}
            >
              {layer.name}
            </button>
            <div className="absolute top-full start-0 mt-1 min-w-[120px] bg-[#16161f] border border-[rgba(255,255,255,0.08)] rounded-lg py-1 opacity-0 invisible group-hover/layer:opacity-100 group-hover/layer:visible group-focus-within/layer:opacity-100 group-focus-within/layer:visible transition-all duration-200 shadow-xl">
              {layer.endpoints.map((ep) =>
                ep.external ? (
                  <a
                    key={ep.label}
                    href={ep.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block px-3 py-1.5 text-[11px] font-mono text-white/70 hover:text-white hover:bg-white/5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#39FF14]"
                  >
                    {ep.label}
                  </a>
                ) : (
                  <Link
                    key={ep.label}
                    href={ep.href}
                    className="block px-3 py-1.5 text-[11px] font-mono text-white/70 hover:text-white hover:bg-white/5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#39FF14]"
                  >
                    {ep.label}
                  </Link>
                ),
              )}
            </div>
          </div>
        ))}
        {/* Topology shortcut */}
        <Link
          href="/ppp/topology"
          className="ms-2 px-2.5 py-1.5 text-[11px] font-mono text-[#39FF14]/80 hover:text-[#39FF14] transition-colors rounded-md hover:bg-[#39FF14]/5 border border-[#39FF14]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#39FF14]"
        >
          GRAPH
        </Link>
      </nav>

      {/* Right side */}
      <div className="flex items-center gap-3">
        <span
          className="hidden sm:inline-block w-2 h-2 rounded-full bg-[#39FF14] shadow-[0_0_8px_rgba(57,255,20,0.5)] animate-pulse"
          aria-hidden="true"
        />
        <span className="hidden sm:inline text-[10px] font-mono text-white/60">ALL SYSTEMS</span>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          className="md:hidden min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-white/75 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#39FF14]"
          aria-label="Menu"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            {menuOpen ? (
              <path strokeLinecap="round" strokeWidth={1.5} d="M6 6l12 12M18 6l-12 12" />
            ) : (
              <path strokeLinecap="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="absolute top-14 inset-x-0 bg-[#0d0d14] border-b border-[rgba(255,255,255,0.06)] md:hidden py-4 px-6 space-y-1">
          {LAYERS.map((layer) => (
            <div key={layer.name} className="py-1">
              <span className="text-[10px] font-mono uppercase tracking-wider text-white/55" style={{ borderInlineStart: `2px solid ${layer.color}66`, paddingInlineStart: '8px' }}>
                {layer.name}
              </span>
              <div className="flex flex-wrap gap-1 mt-1 ms-3">
                {layer.endpoints.map((ep) =>
                  ep.external ? (
                    <a
                      key={ep.label}
                      href={ep.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] font-mono text-white/70 hover:text-white px-2.5 py-1.5 rounded hover:bg-white/5"
                      onClick={() => setMenuOpen(false)}
                    >
                      {ep.label}
                    </a>
                  ) : (
                    <Link
                      key={ep.label}
                      href={ep.href}
                      className="text-[11px] font-mono text-white/70 hover:text-white px-2.5 py-1.5 rounded hover:bg-white/5"
                      onClick={() => setMenuOpen(false)}
                    >
                      {ep.label}
                    </Link>
                  ),
                )}
              </div>
            </div>
          ))}
          <Link
            href="/ppp/topology"
            className="block text-[11px] font-mono text-[#39FF14]/85 hover:text-[#39FF14] px-2 py-2 mt-2 border-t border-white/5 pt-3"
            onClick={() => setMenuOpen(false)}
          >
            ⬡ GRAPH VIEW
          </Link>
        </div>
      )}
    </header>
  )
}
