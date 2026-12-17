import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import GrainientBackground from '../components/GrainientBackground'
import { usePageMeta } from '../utils/usePageMeta'

// Vitrine dos projetos que ligantes desenvolveram em hackathons. A grade de cards e os filtros
// entram em seguida (#8), lendo src/data/projects.js.
function Projetos() {
  usePageMeta('Projetos', 'Conheça os projetos que ligantes da LAMIT criaram em hackathons: o problema, a solução, a equipe e as premiações.')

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
      </main>
      <Footer />
    </div>
  )
}

export default Projetos
