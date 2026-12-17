import { Link, useSearchParams } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import GrainientBackground from '../components/GrainientBackground'
import ProjectFilters from '../components/projects/ProjectFilters'
import { usePageMeta } from '../utils/usePageMeta'
import { filterProjects, getFilterOptions } from '../utils/projects'

// Filtro -> nome do parâmetro na URL (/projetos?ano=2025&hackathon=...&tema=Saúde)
const URL_PARAMS = { year: 'ano', hackathon: 'hackathon', tag: 'tema' }
const OPTIONS_BY_FILTER = { year: 'years', hackathon: 'hackathons', tag: 'tags' }

const options = getFilterOptions()

// Lê os filtros da URL. Valor que não existe nos dados (link antigo ou digitado errado) é ignorado.
function readFilters(searchParams) {
  return Object.fromEntries(
    Object.entries(URL_PARAMS).map(([key, param]) => {
      const value = searchParams.get(param) ?? ''
      const valid = options[OPTIONS_BY_FILTER[key]].map(String).includes(value)
      return [key, valid ? value : '']
    }),
  )
}

// Vitrine dos projetos que ligantes desenvolveram em hackathons, lendo src/data/projects.js.
function Projetos() {
  usePageMeta('Projetos', 'Conheça os projetos que ligantes da LAMIT criaram em hackathons: o problema, a solução, a equipe e as premiações.')

  const [searchParams, setSearchParams] = useSearchParams()
  const filters = readFilters(searchParams)
  const results = filterProjects(filters)

  // A URL é remontada só com filtros válidos (some com valor inválido de link antigo).
  // replace: trocar filtro não empilha entradas no histórico do navegador.
  const handleChange = (key, value) => {
    const nextFilters = { ...filters, [key]: value }
    const next = new URLSearchParams()
    Object.entries(URL_PARAMS).forEach(([filterKey, param]) => {
      if (nextFilters[filterKey]) next.set(param, nextFilters[filterKey])
    })
    setSearchParams(next, { replace: true })
  }
  const handleClear = () => setSearchParams({}, { replace: true })

  return (
    <div className="page-bg" style={{ background: 'none' }}>
      <GrainientBackground />
      <Navbar currentPage="PROJETOS" />

      <main className="projetos-page-content">
        <section className="projetos-hero">
          <p className="projetos-kicker">LAMIT</p>
          <h1>Projetos</h1>
          <p className="projetos-intro">
            Soluções que ligantes da LAMIT criaram em hackathons: o problema, a solução e quem fez acontecer.
          </p>
        </section>

        <section className="projetos-list" aria-labelledby="projetos-list-title">
          <h2 id="projetos-list-title" className="sr-only">
            Lista de projetos
          </h2>

          <ProjectFilters options={options} values={filters} onChange={handleChange} onClear={handleClear} />

          <p className="projetos-count" aria-live="polite">
            {results.length === 1 ? '1 projeto' : `${results.length} projetos`}
          </p>

          {results.length > 0 ? (
            <ul className="projetos-grid">
              {results.map((project) => (
                // Provisório: o ProjectCard (#7) substitui este item quando entrar
                <li key={project.id} className="projetos-grid__item">
                  <Link to={`/projetos/${project.slug}`} className="projetos-grid__link">
                    <span className="projetos-grid__meta">
                      {project.hackathon} · {project.year}
                    </span>
                    <span className="projetos-grid__name">{project.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <div className="projetos-empty">
              <p>Nenhum projeto bate com esses filtros.</p>
              <button type="button" className="project-filters__clear" onClick={handleClear}>
                Limpar filtros
              </button>
            </div>
          )}
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default Projetos
