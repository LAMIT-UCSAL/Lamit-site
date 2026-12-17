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
  // EXEMPLO FICTÍCIO: mostra o formato e cobre os casos de projeto sem premiação e com integrante
  // de fora da liga. Remova quando os primeiros projetos reais forem cadastrados (#15).
  {
    id: 'p000',
    slug: 'projeto-exemplo',
    name: 'Projeto Exemplo',
    hackathon: 'Hackathon Exemplo',
    year: 2026,
    tags: ['Educação', 'Web'],
    problem:
      'Estudantes que chegam à universidade não sabem por onde começar a participar de projetos e eventos de tecnologia, e acabam desistindo antes de tentar.',
    solution:
      'Uma plataforma web que recomenda eventos, ligas e projetos de acordo com o curso e os interesses de cada estudante, com uma trilha de primeiros passos para quem nunca participou de um hackathon.',
    cover: { src: `${MEDIA}/projeto-exemplo/capa.webp`, width: 1200, height: 630 },
    gallery: [
      { src: `${MEDIA}/projeto-exemplo/tela-1.webp`, width: 1280, height: 800, alt: 'Tela inicial com as recomendações de eventos' },
      { src: `${MEDIA}/projeto-exemplo/tela-2.webp`, width: 1280, height: 800, alt: 'Trilha de primeiros passos para o primeiro hackathon' },
    ],
    prototypeUrl: 'https://lamitsite.com.br',
    acceptsSupport: true,
    members: [
      {
        name: 'Ligante Exemplo',
        photo: `${MEDIA}/projeto-exemplo/ligante-exemplo.webp`,
        course: 'Engenharia de Software, 5º semestre',
        roles: ['Front-end', 'Pitch'],
        linkedin: 'https://www.linkedin.com/company/lamit-ucsal/',
        github: 'https://github.com/LAMIT-UCSAL',
      },
      {
        name: 'Outra Ligante',
        photo: `${MEDIA}/projeto-exemplo/outra-ligante.webp`,
        course: 'Análise e Desenvolvimento de Sistemas, 3º semestre',
        roles: ['Design/UX'],
      },
    ],
    externalMembers: ['Integrante de Fora'],
  },
]
