// Filtros da vitrine (/projetos): ano, hackathon e tema/tecnologia, combináveis.
// As opções vêm dos dados (getFilterOptions); o estado mora na URL, controlado pela página.

const FIELDS = [
  { key: 'year', label: 'Ano', optionsKey: 'years' },
  { key: 'hackathon', label: 'Hackathon', optionsKey: 'hackathons' },
  { key: 'tag', label: 'Tema ou tecnologia', optionsKey: 'tags' },
]

function ProjectFilters({ options, values, onChange, onClear }) {
  const hasActive = FIELDS.some(({ key }) => values[key])

  return (
    <form className="project-filters" role="search" aria-label="Filtrar projetos" onSubmit={(event) => event.preventDefault()}>
      {FIELDS.map(({ key, label, optionsKey }) => (
        <label key={key} className="project-filters__field">
          <span className="project-filters__label">{label}</span>
          <select value={values[key] ?? ''} onChange={(event) => onChange(key, event.target.value)}>
            <option value="">Todos</option>
            {options[optionsKey].map((option) => (
              <option key={option} value={String(option)}>
                {option}
              </option>
            ))}
          </select>
        </label>
      ))}

      {hasActive && (
        <button type="button" className="project-filters__clear" onClick={onClear}>
          Limpar filtros
        </button>
      )}
    </form>
  )
}

export default ProjectFilters
