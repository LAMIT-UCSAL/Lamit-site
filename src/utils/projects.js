import { projects } from '../data/projects'

// Do hackathon mais recente para o mais antigo. O sort é estável: dentro do mesmo ano,
// vale a ordem em que os projetos estão em src/data/projects.js.
export function sortByRecent(list = projects) {
  return [...list].sort((a, b) => b.year - a.year)
}

// Premiados mais recentes primeiro (destaque da Home). Sem limit, devolve todos.
export function getAwardedProjects(limit, list = projects) {
  const awarded = sortByRecent(list).filter((project) => project.award)
  return limit === undefined ? awarded : awarded.slice(0, limit)
}

// Projeto da página /projetos/:slug; undefined quando o slug não existe (a página mostra o 404).
export function getProjectBySlug(slug, list = projects) {
  return list.find((project) => project.slug === slug)
}

const byName = (a, b) => a.localeCompare(b, 'pt-BR')

// Opções dos filtros de /projetos, tiradas dos próprios dados: anos do mais recente para o mais
// antigo, hackathons e temas em ordem alfabética, sem repetição.
export function getFilterOptions(list = projects) {
  return {
    years: [...new Set(list.map((project) => project.year))].sort((a, b) => b - a),
    hackathons: [...new Set(list.map((project) => project.hackathon))].sort(byName),
    tags: [...new Set(list.flatMap((project) => project.tags ?? []))].sort(byName),
  }
}

// Aplica os filtros combinados (todos precisam bater). Filtro vazio não restringe nada.
// year chega como texto (vem da URL), por isso a comparação com String().
export function filterProjects({ year, hackathon, tag } = {}, list = projects) {
  return sortByRecent(list).filter(
    (project) =>
      (!year || String(project.year) === year) &&
      (!hackathon || project.hackathon === hackathon) &&
      (!tag || (project.tags ?? []).includes(tag)),
  )
}
