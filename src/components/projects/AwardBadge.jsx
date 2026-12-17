const BRL = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })

// Selo de premiação: só renderiza quando o projeto tem award. Usado no ProjectCard e na página
// do projeto; size="sm" é a versão compacta do card.
function AwardBadge({ award, size }) {
  if (!award) return null

  return (
    <p className={`award-badge${size === 'sm' ? ' award-badge--sm' : ''}`}>
      <span className="award-badge__label">Premiado</span> {award.placement}
      {award.amount ? ` · ${BRL.format(award.amount)}` : ''}
    </p>
  )
}

export default AwardBadge
