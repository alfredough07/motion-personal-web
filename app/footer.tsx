import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { EMAIL, GITHUB, LINKEDIN, RESUME } from './data'

export function Footer() {
  return (
    <footer className="shell" id="contact">
      <div className="contact-row">
        <div>
          <h2>
            Get in touch<span className="period">.</span>
          </h2>
          <a className="email-link" href={`mailto:${EMAIL}`}>
            {EMAIL}
            <ArrowUpRight size={20} />
          </a>
        </div>
        <div className="external-links">
          <a href={GITHUB} target="_blank" rel="noreferrer">
            GitHub <ArrowUpRight />
          </a>
          <a href={LINKEDIN} target="_blank" rel="noreferrer">
            LinkedIn <ArrowUpRight />
          </a>
          <a href={RESUME} target="_blank" rel="noreferrer">
            Résumé <ArrowUpRight />
          </a>
        </div>
      </div>
      <div className="fine-print">
        <span>© {new Date().getFullYear()} Alfredo Zuniga</span>
        <a href="#top">
          Back to top <ArrowUp size={14} />
        </a>
      </div>
    </footer>
  )
}
