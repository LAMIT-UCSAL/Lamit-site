import { Link } from 'react-router-dom'
import AwardBadge from './AwardBadge'

// Card de um projeto da vitrine: capa, hackathon e ano, nome, tags e selo (só se premiado).
// O card inteiro é o link para /projetos/<slug>. Não depende de onde está: é usado na grade de
// /projetos e no destaque da Home (#13). headingLevel ajusta o título à hierarquia da página.
function ProjectCard({ project, headingLevel = 3 }) {
  const { slug, name, hackathon, year, award, tags, cover } = project
  const Heading = `h${headingLevel}`

  return (
    <Link to={`/projetos/${slug}`} className="project-card">
      <img
        className="project-card__cover"
        src={cover.src}
        width={cover.width}
        height={cover.height}
        alt={`Capa do projeto ${name}`}
        loading="lazy"
        decoding="async"
      />
      <div className="project-card__body">
        <p className="project-card__meta">
          {hackathon} · {year}
        </p>
        <Heading className="project-card__name">{name}</Heading>
        <AwardBadge award={award} size="sm" />
        {tags?.length > 0 && (
          <ul className="project-card__tags" aria-label="Temas e tecnologias">
            {tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        )}
      </div>
    </Link>
  )
}

export default ProjectCard
