'use client'

import Link from 'next/link'
import { useRef, useState } from 'react'
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react'
import { useTheme } from 'next-themes'

export function Monogram() {
  return (
    <svg
      aria-hidden="true"
      width="47"
      height="32"
      viewBox="0 0 52 34"
      fill="currentColor"
    >
      <path d="M0 30 14 4h7l6 26h-7l-1-5h-9l3-6h4.9L16 11.8 7 30H0Z" />
      <path d="M24 4h25l-2.7 5.4L33.5 24H47l-3 6H28l-1.6-7.2L38 10H25.4L24 4Z" />
      <circle cx="49" cy="27.3" r="2.7" fill="var(--accent)" />
    </svg>
  )
}

export function Header() {
  const { resolvedTheme, setTheme } = useTheme()
  const [open, setOpen] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  const close = () => setOpen(false)
  return (
    <header
      className="topbar shell"
      onKeyDown={(e) => {
        if (e.key === 'Escape' && open) {
          close()
          trigger.current?.focus()
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) close()
      }}
    >
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Link
        aria-label="Alfredo Zuniga, home"
        className="brand"
        href="/"
        onClick={close}
      >
        <Monogram />
      </Link>
      <button
        type="button"
        className="menu-button"
        aria-expanded={open}
        aria-controls="main-links"
        aria-label={open ? 'Close navigation' : 'Open navigation'}
        ref={trigger}
        onClick={() => setOpen(!open)}
      >
        {open ? <X size={20} /> : <Menu size={21} />}
      </button>
      <nav id="main-links" aria-label="Main navigation" data-expanded={open}>
        <Link onClick={close} href="/#work">
          Work
        </Link>
        <Link onClick={close} href="/#experience">
          Experience
        </Link>
        <Link onClick={close} href="/#about">
          About
        </Link>
      </nav>
      <div className="nav-actions">
        <button
          className="theme-toggle"
          type="button"
          onClick={() => setTheme(resolvedTheme === 'light' ? 'dark' : 'light')}
          aria-label="Switch color theme"
          title="Switch color theme"
        >
          <Sun className="dark-theme-icon" size={19} />
          <Moon className="light-theme-icon" size={18} />
        </button>
        <Link onClick={close} className="contact-link" href="/#contact">
          Get in touch <ArrowUpRight size={16} />
        </Link>
      </div>
    </header>
  )
}
