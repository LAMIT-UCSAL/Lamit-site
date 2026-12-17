import { Link } from 'react-router-dom'

const LEAGUE_EMAIL = 'contato.lamit@gmail.com'

// "Quero apoiar este projeto": o contato com apoiadores passa sempre pela liga, nunca direto
// com a equipe. Só aparece quando a equipe aceitou ser procurada (acceptsSupport).
function SupportBlock({ project }) {
  if (!project.acceptsSupport) return null

  const subject = `Quero apoiar o projeto ${project.name}`
  const body = `Olá, LAMIT! Tenho interesse em apoiar o projeto ${project.name} (${project.hackathon} ${project.year}).\n\n`
  const mailto = `mailto:${LEAGUE_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

  return (
    <section className="project-support" aria-labelledby="project-support-title">
      <h2 id="project-support-title" className="project-support__title">
        Quero apoiar este projeto
      </h2>
      <p className="project-support__text">
        Patrocínio, mentoria, investimento ou espaço para testar: fale com a LAMIT e a gente conecta você à equipe.
      </p>
      <div className="project-support__actions">
        <a className="projeto-btn projeto-btn--primary" href={mailto}>
          Enviar e-mail
        </a>
        <Link className="projeto-btn" to={`/contato?projeto=${encodeURIComponent(project.slug)}`}>
          Usar o formulário
        </Link>
      </div>
      <p className="project-support__email">{LEAGUE_EMAIL}</p>
    </section>
  )
}

export default SupportBlock
