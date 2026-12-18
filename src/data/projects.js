// Vitrine de projetos dos hackathons (/projetos). Cadastrar um projeto = adicionar um objeto
// nesta lista por PR, com as imagens em public/media/projects/<slug>/ (ver CONTRIBUTING.md).
//
// Ordem: do hackathon mais recente para o mais antigo. Dentro do mesmo ano, quem vem primeiro
// na lista aparece primeiro na vitrine (src/utils/projects.js ordena por ano e mantém essa ordem).
//
// Só entram projetos com pelo menos um ligante na equipe, e dados pessoais (nome, foto, curso,
// redes) só de quem autorizou no formulário de coleta.
//
// Campos (? = opcional):
//
//   id              Identificador fixo, nunca muda depois de publicado (ex.: 'p001'). É a chave do
//                   projeto para a futura API (#17); corrigir o nome ou o slug não muda o id.
//   slug            Parte da URL: /projetos/<slug>. Minúsculas, sem acento, palavras com hífen.
//                   Também é o nome da pasta de imagens.
//   name            Nome do projeto.
//   hackathon       Nome do evento, sempre escrito igual entre projetos (é usado no filtro).
//   year            Ano do hackathon (número).
//   award?          Só quando premiado: { placement: '1º lugar', amount?: 10000 }.
//                   amount é o valor em reais (número, sem pontos); omita se o prêmio não foi em dinheiro.
//   tags            Temas e tecnologias, ex.: ['Inteligência Artificial', 'Saúde']. Usados no filtro:
//                   reaproveite a grafia das tags que já existem nesta lista.
//   problem         O desafio que o projeto resolve, em 2 ou 3 frases para quem não conhece o tema
//                   (até ~400 caracteres).
//   solution        O que a equipe criou e como resolve o problema (até ~600 caracteres).
//   cover           Imagem de capa: { src, width, height }. WebP, de preferência 1200×630
//                   (a mesma proporção da prévia de compartilhamento no WhatsApp e no LinkedIn).
//                   O build gera a prévia de /projetos/<slug> a partir dela (scripts/og-pages.mjs):
//                   converte para JPG e recorta pelo centro em 1200×630. Capa em outro formato
//                   perde as bordas na prévia, então deixe o que importa no meio da imagem.
//   gallery?        Telas do protótipo: [{ src, width, height, alt }]. WebP, até ~1600px de largura.
//   prototypeUrl?   Link do protótipo, se ainda estiver no ar.
//   repoUrl?        Link do repositório, se o código for público e a equipe concordar.
//   acceptsSupport  true se a equipe topa ser procurada por apoiadores (pergunta do formulário).
//                   Com false, o bloco "Quero apoiar este projeto" não aparece.
//   members         Ligantes da equipe (todos recebem o badge LAMIT), pelo menos um:
//                     { name, photo, course, roles, linkedin?, github? }
//                     photo: foto de rosto quadrada, WebP, até ~600px
//                     course: curso e semestre, ex.: 'Engenharia de Software, 5º semestre'
//                     roles: papéis no projeto, ex.: ['Front-end', 'Pitch']
//   externalMembers? Integrantes de fora da LAMIT: só os nomes, sem foto (['Nome Sobrenome']).

const MEDIA = '/media/projects'

export const projects = [
  {
    id: 'p003',
    slug: 'synapse',
    name: 'Synapse',
    hackathon: 'Power Tech Hackathon',
    year: 2026,
    award: { placement: 'Menção honrosa' },
    tags: ['Inteligência Artificial', 'Saúde', 'Acessibilidade', 'Web'],
    problem:
      'Muitas empresas querem cuidar da saúde mental dos funcionários, mas o acesso à terapia ainda é caro, burocrático e pouco usado. O desafio, proposto pelo SENAI SP, era tornar esse cuidado simples de contratar para a empresa e fácil de usar para quem trabalha.',
    solution:
      'Criamos um plano de saúde mental para empresas: a empresa paga um valor fixo por funcionário e cada pessoa tem uma sessão por semana com um psicólogo fixo, em total sigilo (a empresa não vê o conteúdo). O funcionário escolhe o psicólogo, remarca sessões e faz check-in diário. O psicólogo gerencia a agenda, acompanha a evolução dos pacientes e recebe alerta quando um check-in chega muito baixo. Tem sugestões com IA, acessibilidade e consentimento conforme a LGPD.',
    cover: { src: `${MEDIA}/synapse/capa.webp`, width: 1200, height: 630 },
    gallery: [
      { src: `${MEDIA}/synapse/tela-funcionario.webp`, width: 1440, height: 900, alt: 'Início do funcionário, com agenda, próxima sessão e índice de bem-estar' },
      { src: `${MEDIA}/synapse/tela-escolha-psicologo.webp`, width: 1440, height: 900, alt: 'Busca e escolha do psicólogo do plano' },
      { src: `${MEDIA}/synapse/tela-check-in.webp`, width: 1440, height: 900, alt: 'Check-in diário com pergunta sobre concentração' },
      { src: `${MEDIA}/synapse/tela-synapse-ai.webp`, width: 1440, height: 900, alt: 'Sugestões de cuidado da Synapse AI a partir dos check-ins' },
      { src: `${MEDIA}/synapse/tela-psicologo.webp`, width: 1440, height: 900, alt: 'Início do psicólogo, com sessões para avaliar' },
      { src: `${MEDIA}/synapse/tela-agenda-psicologo.webp`, width: 1440, height: 900, alt: 'Agenda semanal do psicólogo' },
      { src: `${MEDIA}/synapse/tela-pacientes.webp`, width: 1440, height: 900, alt: 'Lista de pacientes em acompanhamento semanal' },
    ],
    prototypeUrl: 'https://synapse-sooty-delta.vercel.app/',
    repoUrl: 'https://github.com/Aquinozz/Synapse',
    // A equipe pediu para conversar antes: mudar para true só depois de combinar com ela
    acceptsSupport: false,
    members: [
      {
        name: 'Matheus Ryan Alves Santos',
        photo: `${MEDIA}/synapse/matheus-ryan.webp`,
        course: 'Engenharia de Software, 1º semestre',
        roles: ['Front-end', 'Back-end', 'Design/UX', 'Dados e IA', 'Pitch', 'Negócios e pesquisa'],
        linkedin: 'https://www.linkedin.com/in/matheus-ryan-santos',
        github: 'https://github.com/MatheusRyans',
      },
    ],
    externalMembers: ['Íris Arcanjo', 'Laura Sampaio', 'Murilo Aquino'],
  },
  {
    id: 'p002',
    slug: 'aineedhealth',
    name: 'AIneedHealth',
    hackathon: 'NASA Space Apps Challenge',
    year: 2026,
    tags: ['Saúde', 'Web', 'Dados e analytics'],
    problem:
      'Em missões longas, como uma viagem a Marte, uma mensagem pode levar até 22 minutos para chegar à Terra. Então o astronauta não pode esperar a equipe médica: precisa entender a própria saúde ali, na hora. Os aparelhos atuais coletam muitos dados, mas quase não ajudam a interpretar o que eles significam.',
    solution:
      'Criamos um software que monitora a saúde do astronauta comparando cada leitura com o "normal" dele mesmo e cruzando sinais vitais, sono e outros indicadores. O sistema classifica o estado em BOA, ALERTA ou CRÍTICA e explica cada alerta: o que aconteceu, por quê, com que evidência e qual o próximo passo. Tem perfis de missão (ISS, Lua, Marte e espaço profundo), check-in diário e se baseia em dados e padrões da NASA. É um protótipo de apoio à decisão, não um dispositivo médico.',
    cover: { src: `${MEDIA}/aineedhealth/capa.webp`, width: 1200, height: 630 },
    gallery: [
      { src: `${MEDIA}/aineedhealth/tela-alto-risco.webp`, width: 1440, height: 900, alt: 'Estado de atenção, com orientação para contatar o médico de voo' },
      { src: `${MEDIA}/aineedhealth/tela-tendencia.webp`, width: 1440, height: 900, alt: 'Alerta de tendência negativa por possível fadiga operacional' },
      { src: `${MEDIA}/aineedhealth/tela-poeira-lunar.webp`, width: 1440, height: 900, alt: 'Alerta de exposição à poeira lunar depois de uma atividade fora da nave' },
      { src: `${MEDIA}/aineedhealth/tela-check-in.webp`, width: 1440, height: 900, alt: 'Check-in diário com medições e sintomas do astronauta' },
      { src: `${MEDIA}/aineedhealth/tela-equipe-medica.webp`, width: 1440, height: 900, alt: 'Painel da equipe médica com o estado de toda a tripulação' },
    ],
    prototypeUrl: 'https://aineedhealth.vercel.app/',
    repoUrl: 'https://github.com/MatheusRyans/Nasa-Space-Apps-2026',
    acceptsSupport: true,
    members: [
      {
        name: 'Matheus Ryan Alves Santos',
        photo: `${MEDIA}/aineedhealth/matheus-ryan.webp`,
        course: 'Engenharia de Software, 1º semestre',
        roles: ['Front-end', 'Back-end', 'Design/UX', 'Dados e IA', 'Pitch', 'Negócios e pesquisa', 'Liderança'],
        linkedin: 'https://www.linkedin.com/in/matheus-ryan-santos',
        github: 'https://github.com/MatheusRyans',
      },
    ],
    externalMembers: ['Cauã de Mesquita', 'Clara Beatriz', 'Alvaro Boaventura'],
  },
  {
    id: 'p001',
    slug: 'sesi-presente',
    name: 'SESI+ Presente',
    hackathon: 'Hackathon SESI Saúde',
    year: 2026,
    tags: ['Saúde', 'Mineração e indústria', 'Aplicativo mobile', 'Web'],
    problem:
      'A baixa adesão dos trabalhadores às práticas de autocuidado e saúde preventiva, devido à falta de tempo, motivação e dificuldade de conciliar os cuidados com a rotina de trabalho. O desafio é transformar o autocuidado em um hábito contínuo.',
    solution:
      'Desenvolvemos o SESI+ Presente, uma plataforma que incentiva o autocuidado por meio de trilhas personalizadas de saúde, gamificação e recompensas. Os trabalhadores acumulam pontos ao realizar atividades de prevenção e cuidado com a saúde, podendo trocá-los por benefícios. A solução busca aumentar o engajamento dos funcionários e fortalecer a cultura de saúde preventiva nas empresas.',
    cover: { src: `${MEDIA}/sesi-presente/capa.webp`, width: 1200, height: 630 },
    gallery: [
      { src: `${MEDIA}/sesi-presente/tela-trilha.webp`, width: 1600, height: 759, alt: 'Trilha de saúde do funcionário, com o próximo passo do dia' },
      { src: `${MEDIA}/sesi-presente/tela-minha-saude.webp`, width: 1600, height: 752, alt: 'Minha Saúde, com hábitos, descanso, biblioteca e flashcards' },
      { src: `${MEDIA}/sesi-presente/tela-agenda.webp`, width: 1600, height: 757, alt: 'Agenda com a consulta de retorno para confirmar ou remarcar' },
      { src: `${MEDIA}/sesi-presente/tela-conquistas.webp`, width: 1600, height: 749, alt: 'Conquistas, com pontos, selos e catálogo de recompensas' },
    ],
    prototypeUrl: 'https://projeto-final-hacka.vercel.app/#/funcionario/trilha',
    repoUrl: 'https://github.com/davv1-dev/NOVAFORGE',
    acceptsSupport: true,
    members: [
      {
        name: 'Maycon Andrade Santos',
        photo: `${MEDIA}/sesi-presente/maycon-andrade.webp`,
        course: 'Engenharia de Software, 6º semestre',
        roles: ['Back-end', 'Negócios e pesquisa', 'Liderança'],
        linkedin: 'https://www.linkedin.com/in/maycon-andrade-1b4759352/',
        github: 'https://github.com/MayconAnd',
      },
      {
        name: 'Davi Amaral Santana',
        photo: `${MEDIA}/sesi-presente/davi-amaral.webp`,
        course: 'Engenharia de Software, 6º semestre',
        roles: ['Back-end', 'Dados e IA', 'Negócios e pesquisa'],
        linkedin: 'https://www.linkedin.com/in/davi-amaral-santana-1200152b6/',
        github: 'https://github.com/davv1-dev',
      },
    ],
    externalMembers: ['Ísis Silva Sena', 'Victor Mendes Ferreira Bittencourt', 'Geovanna dos Santos Belem', 'Yasmin Rodrigues de Souza Barros'],
  },
]
