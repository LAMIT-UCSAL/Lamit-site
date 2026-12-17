import { Link, useParams } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import GrainientBackground from '../components/GrainientBackground'
import NotFound from './NotFound'
import { usePageMeta } from '../utils/usePageMeta'
import { getProjectBySlug } from '../utils/projects'

const BRL = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })

// /projetos/:slug. Slug desconhecido cai na 404 do site. A página do projeto fica num componente
// à parte (com key) para que trocar de projeto monte tudo de novo, inclusive título e descrição.
function Projeto() {
  const { slug } = useParams()
  const project = getProjectBySlug(slug)

  if (!project) return <NotFound />
  return <ProjetoDetalhe key={project.id} project={project} />
}

function ProjetoDetalhe({ project }) {
  const { name, hackathon, year, award, tags, problem, solution, cover, prototypeUrl, repoUrl } = project
  usePageMeta(name, `${name}, projeto criado por ligantes da LAMIT no ${hackathon} ${year}. ${problem}`)

  return (
    <div className="page-bg" style={{ background: 'none' }}>
      <GrainientBackground />
      <Navbar currentPage="PROJETOS" />

      <main className="projeto-page">
        <Link to="/projetos" className="projeto-back">
          <span aria-hidden="true">←</span> Voltar para projetos
        </Link>

        <header className="projeto-header">
          <p className="projeto-kicker">
            {hackathon} · {year}
          </p>
          <h1>{name}</h1>
          {award && (
            <p className="projeto-award">
              <span className="projeto-award__label">Premiado</span> {award.placement}
              {award.amount ? ` · ${BRL.format(award.amount)}` : ''}
            </p>
          )}
          {tags?.length > 0 && (
            <ul className="projeto-tags" aria-label="Temas e tecnologias">
              {tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          )}
        </header>

        <img
          className="projeto-cover"
          src={cover.src}
          width={cover.width}
          height={cover.height}
          alt={`Capa do projeto ${name}`}
          fetchpriority="high"
        />

        {(prototypeUrl || repoUrl) && (
          <div className="projeto-actions">
            {prototypeUrl && (
              <a className="projeto-btn projeto-btn--primary" href={prototypeUrl} target="_blank" rel="noopener noreferrer">
                Ver protótipo <span aria-hidden="true">↗</span>
                <span className="sr-only"> (abre em nova aba)</span>
              </a>
            )}
            {repoUrl && (
              <a className="projeto-btn" href={repoUrl} target="_blank" rel="noopener noreferrer">
                Repositório <span aria-hidden="true">↗</span>
                <span className="sr-only"> (abre em nova aba)</span>
              </a>
            )}
          </div>
        )}

        <div className="projeto-panels">
          <section className="projeto-panel" aria-labelledby="projeto-problema">
            <h2 id="projeto-problema">Problema</h2>
            <p>{problem}</p>
          </section>
          <section className="projeto-panel" aria-labelledby="projeto-solucao">
            <h2 id="projeto-solucao">Solução</h2>
            <p>{solution}</p>
          </section>
        </div>

        {/* Galeria de telas: #10 (project.gallery) */}

        {/* Equipe, com MemberCard dos ligantes e nomes de quem é de fora: #11 (project.members, project.externalMembers) */}

        {/* "Quero apoiar este projeto", só com project.acceptsSupport: #12 */}
      </main>
      <Footer />
    </div>
  )
}

export default Projeto
