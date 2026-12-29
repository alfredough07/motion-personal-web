import { ArrowUpRight, Plus } from 'lucide-react'
import { GITHUB, LINKEDIN, RESUME, experiments, positions } from './data'
import { Knot } from '@/components/knot'
import { WorkGallery } from './work-gallery'

export const metadata = { alternates: { canonical: '/' } }

function SocialIcons() {
  return (
    <>
      <a
        href={GITHUB}
        className="icon-link"
        aria-label="GitHub profile"
        title="GitHub"
        target="_blank"
        rel="noreferrer"
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 .7A11.6 11.6 0 0 0 8.3 23.3c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.5-1.3-1.3-1.7-1.3-1.7-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.6-.3-5.4-1.3-5.4-5.8 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.2-3.1 0 0 1-.3 3.3 1.2a11.6 11.6 0 0 1 6 0C17.6 4.9 18.6 5 18.6 5c.7 1.7.3 2.9.2 3.2.8.8 1.2 1.9 1.2 3.2 0 4.5-2.8 5.5-5.4 5.8.4.4.8 1 .8 2.1v3.4c0 .3.2.7.8.6A11.6 11.6 0 0 0 12 .7Z" />
        </svg>
      </a>
      <a
        href={LINKEDIN}
        className="icon-link"
        aria-label="LinkedIn profile"
        title="LinkedIn"
        target="_blank"
        rel="noreferrer"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M2 0h20a2 2 0 0 1 2 2v20a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2Zm3.3 3.2a2.1 2.1 0 1 0 0 4.2 2.1 2.1 0 0 0 0-4.2ZM3.5 9v11.5H7V9zm5.8 0v11.5h3.6v-5.7c0-1.5.3-2.9 2.1-2.9s1.9 1.7 1.9 3v5.6h3.6v-6.3c0-3.1-.7-5.5-4.3-5.5-1.8 0-3 1-3.5 1.9V9z"
          />
        </svg>
      </a>
    </>
  )
}

export default function Home() {
  return (
    <main id="main" className="shell">
      <section className="hero" aria-labelledby="name">
        <div className="intro">
          <p className="eyebrow">
            <span />
            Software engineer
          </p>
          <h1 id="name">
            Alfredo Zuniga<span className="period">.</span>
          </h1>
          <p className="bio">
            I build full-stack apps with React, TypeScript, and Java. Lately,
            I’ve been connecting AI assistants to the tools I use every day.
          </p>
          <div className="intro-links">
            <a
              className="primary"
              href={RESUME}
              target="_blank"
              rel="noreferrer"
            >
              View résumé <ArrowUpRight size={18} strokeWidth={2.2} />
            </a>
            <SocialIcons />
          </div>
        </div>
        <div className="sculpture" aria-hidden="true">
          <Knot />
        </div>
      </section>
      <WorkGallery />
      <section id="experience" className="block-section">
        <h2>Experience</h2>
        {positions.map((job) => (
          <article key={job.company} className="role-row">
            <div className="role-name">
              <h3>{job.company}</h3>
              <p>{job.role}</p>
            </div>
            <p>{job.detail}</p>
            <span className="date">{job.date}</span>
          </article>
        ))}
      </section>
      <section className="block-section" aria-label="Other work">
        <h2>Experiments</h2>
        {experiments.map((item) => (
          <details key={item.name} className="experiment">
            <summary>
              <span>{item.name}</span>
              <span>{item.description}</span>
              <Plus size={20} />
            </summary>
            <p>{item.detail}</p>
          </details>
        ))}
      </section>
      <section id="about" className="block-section about">
        <h2>About me</h2>
        <div className="about-grid">
          <p>
            I like working on the parts of software that people notice when
            something goes wrong. Did my entry save? Did the planner miss an
            exam date? Can this assistant see a record I meant to keep private?
          </p>
          <div>
            <h3>University of Texas at Arlington</h3>
            <p>BS in Computer Science · Expected December 2026</p>
            <h3>ColorStack</h3>
            <p>Member since 2023</p>
          </div>
        </div>
        <dl className="skills">
          <div>
            <dt>Languages</dt>
            <dd>Java, TypeScript, Python, SQL, JavaScript</dd>
          </div>
          <div>
            <dt>Web &amp; backend</dt>
            <dd>React, Next.js, Spring Boot, Flask, Node.js</dd>
          </div>
          <div>
            <dt>Infrastructure &amp; AI</dt>
            <dd>Cloudflare, Supabase, Docker, GitHub Actions, MCP</dd>
          </div>
        </dl>
      </section>
    </main>
  )
}
