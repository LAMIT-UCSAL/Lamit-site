import { Link } from 'react-router-dom'
import ProjectCard from '../projects/ProjectCard'
import { getAwardedProjects } from '../../utils/projects'

// Destaque da vitrine na Home: os 3 premiados mais recentes (critério da diretoria, não escolha
// manual). Com menos de 3, mostra os que houver; sem nenhum premiado, a faixa não aparece.
const featured = getAwardedProjects(3)

function FeaturedProjects() {
  if (featured.length === 0) return null

  return (
    <section className="home-projects" aria-labelledby="home-projects-title">
      <div className="home-projects__header">
        <p className="home-projects__kicker">Projetos</p>
        <h2 id="home-projects-title" className="home-projects__title">
          Premiados em hackathons.
        </h2>
      </div>

      <ul className="home-projects__grid">
        {featured.map((project) => (
          <li key={project.id}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>

      <Link to="/projetos" className="projeto-btn projeto-btn--primary home-projects__all">
        Ver todos os projetos
      </Link>
    </section>
  )
}

export default FeaturedProjects
