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
