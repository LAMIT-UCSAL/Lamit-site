// Fotos do carrossel, em public/media/gallery/carrossel/ (<id>.webp e <id>.jpg).
// São as fotos originais, sem moldura: a moldura é feita em CSS (.home-carousel__frame) e muda com o tema.
// Na horizontal e recortadas na equipe, sem deixar ninguém de fora. A altura é a mesma para todas e a largura acompanha a foto.
export const hackathonPhotos = [
  { id: 'sesi-saude-equipe', width: 1200, height: 896, alt: 'Equipe comemora o 2º lugar no Hackathon SESI Saúde com o cheque de R$ 4.000' },
  { id: 'hackathon-mineracao', width: 1651, height: 1080, alt: 'Equipes da LAMIT reunidas no Hackathon+ Mineração' },
  { id: 'nasa-space-apps', width: 1558, height: 1080, alt: 'Equipe da LAMIT no NASA Space Apps Challenge Salvador' },
  { id: 'ocean-equipe-1', width: 1460, height: 1080, alt: 'Equipe abraçada no Ocean Hackathon, em Salvador' },
  { id: 'lauro-escadaria', width: 1464, height: 1080, alt: 'Grupo com a bandeira da LAMIT em um hub de inovação de Lauro de Freitas' },
  { id: 'oceanhub-premiacao', width: 1807, height: 1080, alt: 'Equipe com os prêmios recebidos em um hackathon do OceanHub' },
  { id: 'tjba-equipe', width: 1200, height: 840, alt: 'Equipe reunida no Hackathon do Tribunal de Justiça da Bahia' },
  { id: 'unifacs-bandeira', width: 1778, height: 1080, alt: 'Grupo com a bandeira da LAMIT em evento na UNIFACS' },
  { id: 'hsu-equipe', width: 1528, height: 1080, alt: 'Equipe em frente ao painel do HSU 2026' },
  { id: 'ocean-equipe-2', width: 1494, height: 1080, alt: 'Equipe sorrindo no Ocean Hackathon, em Salvador' },
  { id: 'tjba-premiacao', width: 1032, height: 744, alt: 'Equipe comemora o 2º lugar no Hackathon do Tribunal de Justiça da Bahia' },
  { id: 'equipe-mesa', width: 1339, height: 1080, alt: 'Equipe em volta da mesa de trabalho durante um hackathon' },
  { id: 'sesi-saude-palco', width: 960, height: 603, alt: 'Equipe no palco com o cheque do 2º lugar do Hackathon SESI Saúde' },
  { id: 'ufba-equipe', width: 1532, height: 1080, alt: 'Equipe na Escola de Administração da UFBA' },
  { id: 'ocean-equipe-3', width: 1776, height: 1080, alt: 'Equipe reunida no Ocean Hackathon, em Salvador' },
  { id: 'oceanhub-equipe', width: 1040, height: 712, alt: 'Equipe em frente ao painel do OceanHub' },
  { id: 'lauro-equipe', width: 1482, height: 1080, alt: 'Equipe sentada em um hub de inovação de Lauro de Freitas' },
  { id: 'ocean-equipe-4', width: 1391, height: 1080, alt: 'Equipe posando no Ocean Hackathon, em Salvador' },
  { id: 'sesi-saude-cheque', width: 1200, height: 904, alt: 'Equipe com o cheque de R$ 4.000 do Hackathon SESI Saúde' },
  { id: 'equipe-prototipo', width: 1409, height: 1080, alt: 'Três integrantes mostram o protótipo no notebook' },
  { id: 'ocean-equipe-5', width: 1393, height: 1080, alt: 'Equipe em duas fileiras no Ocean Hackathon, em Salvador' },
  { id: 'tjba-palco', width: 748, height: 544, alt: 'Equipe no palco do Hackathon do Tribunal de Justiça da Bahia' },
].map((photo) => ({ ...photo, base: `/media/gallery/carrossel/${photo.id}` }))

export const events = [
  {
    id: 'onboarding-lamit',
    title: 'Onboarding LAMIT',
    date: '11 de abril de 2026',
    role: 'Organização',
    description:
      'Evento de abertura da LAMIT, reunindo mais de 180 pessoas para conhecer a liga e suas frentes de atuação.',
    photo: {
      base: '/media/gallery/eventos/eventoOnboarding',
      width: 1280,
      height: 854,
      alt: 'Público reunido no Onboarding LAMIT 2026',
    },
    reverse: false,
  },
  {
    id: 'gdg-build-with-ai',
    title: 'GDG Build With AI',
    date: '9 de maio de 2026',
    role: 'Colaboração',
    description:
      'Mais de 160 pessoas de público pagante e diversas trilhas sobre inteligência artificial, a LAMIT atuou como colaboradora do evento.',
    photo: {
      base: '/media/gallery/eventos/eventoGDG',
      width: 1600,
      height: 901,
      alt: 'Equipe da LAMIT no evento GDG Build With AI',
    },
    reverse: true,
  },
  {
    id: 'amo-o-que-faco-ucsal',
    title: 'Amo o que Faço UCSAL',
    date: '15 de maio de 2026',
    role: 'Parceria e cobertura',
    description:
      'Cerca de 100 estudantes da UCSAL discutindo o futuro do mercado de trabalho, em parceria com a Scupp Ventures. A LAMIT apoiou a divulgação e a cobertura do evento.',
    photo: {
      base: '/media/gallery/eventos/eventoUcsal',
      width: 1600,
      height: 901,
      alt: 'Auditório da UCSAL durante o evento Amo o que Faço',
    },
    reverse: false,
  },
  {
    id: 'imersao-lamit',
    title: 'Imersão LAMIT',
    date: '11 de julho de 2026',
    role: 'Organização',
    description:
      'Trilhas sobre Web3, LinkedIn e carreira, gestão de projetos e agentes de IA, reunindo mais de 150 pessoas em um evento realizado pela própria LAMIT.',
    photo: {
      base: '/media/gallery/eventos/eventoImersao2',
      width: 1600,
      height: 1067,
      alt: 'Participantes da Imersão LAMIT 2026',
    },
    reverse: true,
  },
]

// Números de impacto informados pela diretoria (2026-10-14).
// count/prefix/suffix: animação de contagem (value é o texto final, lido por leitores de tela)
// highlight: card de destaque em texto, sem número
export const impactStats = [
  { value: '40+', count: 40, suffix: '+', label: 'hackathons disputados' },
  { value: '20+', count: 20, suffix: '+', label: 'pódios conquistados' },
  { value: 'R$ 30 mil+', prefix: 'R$ ', count: 30, suffix: ' mil+', label: 'em premiações' },
  { value: 'Viagens internacionais', label: 'e outras bolsas conquistadas', highlight: true },
]

export const communityCta = {
  href: 'https://chat.whatsapp.com/JKebVc0VWJpBCSHdorQ3b6',
}

// Parceiros (mesma lista do EVE Hub). Logos em public/media/partners/, em WebP com 140px de altura.
// tall: logos verticais, que precisam de mais altura para ter o mesmo peso visual dos horizontais.
export const partners = [
  { name: 'GDG Salvador', logo: '/media/partners/gdg-salvador.webp', tall: true },
  { name: 'GDG Lauro de Freitas', logo: '/media/partners/gdg-lauro-de-freitas.webp', tall: true },
  { name: 'NEXUPP', logo: '/media/partners/nexupp.webp' },
  { name: 'SCUPP', logo: '/media/partners/scupp.webp' },
  { name: 'Stem para as Minas', logo: '/media/partners/stem-para-as-minas.webp' },
  { name: 'Isso Não É Um Rádio', logo: '/media/partners/isso-nao-e-um-radio.webp' },
  { name: 'Red Bull', logo: '/media/partners/red-bull.webp' },
  { name: 'Rocketseat', logo: '/media/partners/rocketseat.webp' },
]

export const partnershipCta = {
  href: 'https://forms.gle/VQshwDE4bDSfuNWX8',
}
