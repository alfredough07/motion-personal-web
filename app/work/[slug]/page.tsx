import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { projects } from '../../data'
import { ProjectArt } from '../../project-art'

type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.id }))
}

async function projectFor({ params }: Props) {
  const { slug } = await params
  return projects.find((p) => p.id === slug) ?? notFound()
}

export async function generateMetadata(props: Props) {
  const p = await projectFor(props)
  return {
    title: p.name,
    description: p.summary,
    alternates: { canonical: `/work/${p.id}` },
  }
}

export default async function CaseStudy(props: Props) {
  const p = await projectFor(props)
  const next = projects[(projects.indexOf(p) + 1) % projects.length]
  return (
    <main className="shell case" id="main">
      <Link className="back" href="/#work">
        <ArrowLeft size={16} /> All work
      </Link>
      <article>
        <p className="eyebrow">
          <span />
          {p.category}
        </p>
        <h1>
          {p.name}
          <span className="period">.</span>
        </h1>
        <p className="case-intro">{p.intro}</p>
        <ul className="tags">
          {p.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <figure>
          <ProjectArt id={p.id} />
          <figcaption>
            {p.id === 'ai-memory'
              ? 'Concept illustration of shared memory layers.'
              : 'Interface concept with fictional data.'}
          </figcaption>
        </figure>
        <div className="reading">
          <h2>{p.challenge}</h2>
          <p>{p.problem}</p>
          <p>{p.approach}</p>
          <p>{p.evidence}</p>
          <h3>My role</h3>
          <p>{p.role}</p>
        </div>
      </article>
      <Link href={`/work/${next.id}`} className="next-case">
        <span>Next project</span>
        <strong>
          {next.name} <ArrowRight />
        </strong>
      </Link>
    </main>
  )
}
