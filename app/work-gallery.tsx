'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight, LayoutGrid, List } from 'lucide-react'
import { projects } from './data'
import { ProjectArt } from './project-art'

export function WorkGallery() {
  const [list, setList] = useState(false)
  return (
    <section id="work" aria-labelledby="work-title">
      <div className="section-bar">
        <h2 id="work-title">Selected work</h2>
        <div className="view-switch" role="group" aria-label="Project layout">
          <button
            aria-label="Grid view"
            title="Grid view"
            aria-pressed={!list}
            onClick={() => setList(false)}
          >
            <LayoutGrid size={17} />
          </button>
          <button
            aria-label="List view"
            title="List view"
            aria-pressed={list}
            onClick={() => setList(true)}
          >
            <List size={19} />
          </button>
        </div>
      </div>
      <div className={list ? 'projects list-view' : 'projects'}>
        {projects.map((p) => (
          <Link
            href={`/work/${p.id}`}
            key={p.id}
            className="project"
            aria-label={`Read the ${p.name} case study`}
          >
            <ProjectArt id={p.id} />
            <div className="project-info">
              <h3>
                {p.name}
                <ArrowUpRight size={19} strokeWidth={1.8} />
              </h3>
              <p>{p.summary}</p>
              <ul className="tags">
                {p.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
