# Como contribuir

**Leitura obrigatória para quem vai mexer no site da LAMIT.** Toda PR é revisada
com base neste guia, e PR que não segue o que está aqui volta para ajuste.

Se você nunca trabalhou em equipe com Git, este guia é pra você. Leia uma vez
inteiro antes do primeiro commit — são 5 minutos e evitam a maior parte da dor.

## A regra que explica todas as outras

A branch `main` é sagrada e está protegida: **ninguém commita direto nela**. Tudo
entra por Pull Request com pelo menos uma aprovação. A única exceção é a conta de
quem coordena o site, reservada para correções urgentes no ar.

Isso não é burocracia. É o que garante que, em qualquer momento, a `main` funciona —
e que ninguém sobrescreve o trabalho de outra pessoa sem perceber.

## Rodando o site na sua máquina

Você precisa do [Node.js](https://nodejs.org) 18 ou mais novo e do Git.

```bash
git clone https://github.com/LAMIT-UCSAL/Lamit-site.git
cd Lamit-site
npm install
npm run dev
```

O site abre em `http://localhost:5173` e recarrega sozinho a cada alteração.

Antes de abrir a PR, rode também o build. Ele precisa terminar sem erro:

```bash
npm run build
```

## O fluxo, do começo ao fim

### 1. Pegue uma issue

Vá em [Issues](../../issues) e filtre pelo milestone do momento (por exemplo,
**Vitrine de Projetos v1**). O quadro do projeto mostra o que está livre, em
andamento e em revisão. Se está começando, procure a etiqueta
**`boa primeira tarefa`**.

**Antes de escrever qualquer código**, clique em *Assignees* e coloque seu nome.
Isso avisa aos outros que a tarefa tem dono. Duas pessoas fazendo a mesma coisa é
o desperdício mais comum e o mais fácil de evitar.

Toda issue tem um bloco **"Pronto quando"**. É o combinado do que conta como
terminado — não é sugestão. Se estiver ambíguo, pergunte na própria issue, assim
a resposta fica registrada para quem vier depois.

Algumas issues dependem de outras (está escrito na issue). Se a sua depende de uma
que ainda não entrou, combine com quem está nela antes de começar.

### 2. Atualize sua `main` e crie a branch

```bash
git checkout main
git pull
git checkout -b 12-pagina-do-projeto
```

O nome da branch é **número da issue + descrição curta em minúsculas com hífen**.
Olhando a lista de branches, dá para saber o que cada pessoa está fazendo.

Faça isso toda vez. Branch criada a partir de uma `main` velha gera conflito
desnecessário depois.

### 3. Trabalhe em pedaços pequenos

Commits pequenos e frequentes, cada um com uma ideia só. Neste repositório a
mensagem começa com o **tipo** da mudança, seguido do que foi feito em português:

```bash
git add caminho/do/arquivo
git commit -m "feat: filtro por ano na vitrine de projetos"
```

| Tipo | Quando usar |
|---|---|
| `feat:` | algo novo para quem visita o site |
| `fix:` | correção de algo que estava quebrado |
| `style:` | só visual (CSS), sem mudar comportamento |
| `docs:` | documentação, como este arquivo |
| `chore:` | manutenção, configuração, dependências |

Explique *o quê*, não *como*:

- ✅ `feat: filtro por ano na vitrine de projetos`
- ✅ `fix: card do projeto quebrando no celular`
- ❌ `alterações` · `wip` · `agora vai` · `commit`

Você vai reler essas mensagens daqui a três semanas tentando entender o que
quebrou. Escreva para esse seu eu futuro.

### 4. Suba e abra a Pull Request

```bash
git push -u origin 12-pagina-do-projeto
```

O GitHub responde com um link para abrir a PR. O template já pergunta o que
importa: o que mudou, como testar, qual issue fecha.

Escreva `Closes #12` na descrição — a issue fecha sozinha quando a PR entrar.

Mudou algo visual? **Coloque um print do antes e depois**, no computador e no
celular. Quem revisa entende em 5 segundos o que levaria 5 minutos rodando.

**PR pequena é revisada rápido; PR gigante fica dias parada.** Se a tarefa é
grande, quebre em duas ou três PRs que entram em sequência.

### 5. Revisão

Alguém do time revisa. Comentário em revisão é sobre o código, nunca sobre a
pessoa — e receber comentário é normal, acontece com todo mundo, inclusive com
quem tem dez anos de experiência.

Se pedirem mudanças: faça na mesma branch, commit, push. A PR atualiza sozinha.

### 6. Depois do merge

```bash
git checkout main
git pull
git branch -d 12-pagina-do-projeto
```

Branch que já entrou não serve para mais nada. Apagar mantém a lista limpa.

**Merge não é publicação.** O que entra na `main` vai para o ar quando a diretoria
publica o site. Não rode `wrangler deploy` nem mexa no Cloudflare.

## Padrões do código

O site é React + Vite. Antes de criar algo, veja como as páginas e componentes que
já existem fazem — o objetivo é que o código novo pareça escrito pela mesma pessoa.

**Onde cada coisa fica**

- Páginas (uma por rota): `src/pages/`
- Componentes: `src/components/` (os da Home ficam em `src/components/home/`)
- Dados e textos do site: `src/data/` — conteúdo não fica espalhado dentro dos componentes
- Estilos: `src/styles/style.css` (geral) e `src/styles/home.css` (Home)
- Imagens e vídeos: `public/media/`

**Visual**

- Cores, fontes, raios e espaçamentos saem das variáveis do topo de
  `src/styles/style.css` (`--color-*`, `--radius-*`, `--font-primary`). **Não
  escreva cor solta** como `#164194` no CSS de um componente.
- O site tem **tema claro e escuro**. Toda tela nova precisa funcionar e ser
  legível nos dois — teste clicando no botão de sol/lua do menu.
- O site é usado principalmente no **celular**. Teste em largura de celular
  (as quebras do CSS são 920px, 760px e 480px) antes de abrir a PR.

**Imagens**

- Use WebP sempre que possível e não suba fotos gigantes (celular tira fotos de
  4000px; o site não precisa disso).
- Toda imagem tem `alt` descrevendo o que mostra. Imagem só decorativa usa `alt=""`.

**Outras regras**

- Comentários no código em português, explicando o *porquê*, não o óbvio.
- Não adicione biblioteca nova (`npm install alguma-coisa`) sem combinar antes
  na issue. Cada dependência é mais coisa para manter e mais peso para o site.
- Sua mudança não pode quebrar as outras páginas. Antes da PR, dê uma volta por
  Home, Diretoria e Contato.

## Cadastrando projetos na vitrine

Os projetos da vitrine ficam em `src/data/projects.js`, com as imagens em
`public/media/projects/<nome-do-projeto>/`. O formato de cada campo está descrito
no topo desse arquivo.

**Dados pessoais exigem autorização.** Foto, nome, curso e redes sociais de alguém
só entram no site se essa pessoa autorizou (o formulário de coleta da liga registra
isso). Integrantes de fora da LAMIT aparecem só com o nome, sem foto. Na dúvida,
não suba — pergunte na issue.

## Segurança — isto aqui não tem meio-termo

**Este repositório é público.** Qualquer pessoa na internet lê o que você subir.

Nunca comite senha, token, chave de API ou string de conexão de banco. Nem
"temporariamente", nem "só para testar". Uma vez enviado, está no histórico do Git
para sempre, mesmo que você apague no commit seguinte — e bots varrem o GitHub
procurando exatamente isso, em minutos.

O que fazer:

- O site hoje não precisa de nenhuma chave para rodar. Se a sua tarefa precisar
  de uma, pare e fale com a diretoria antes
- Localmente, use um arquivo `.env` — que está no `.gitignore` e nunca sobe
- Comitou algo por engano? **Avise imediatamente**, sem vergonha nenhuma. A chave
  precisa ser revogada e trocada, e quanto mais cedo, menor o estrago. Apagar em
  silêncio é muito pior do que avisar.

## Sobre usar IA

Pode usar. Ninguém aqui é contra.

O combinado é: **você é responsável pelo que envia**. Se não sabe explicar o que o
código faz na revisão, ele ainda não está pronto para a PR. IA acerta muito e erra
com uma confiança impressionante — a revisão é sua, não dela.

## Ficou travado?

Pergunte. Na issue, na PR ou no grupo. Ninguém aqui espera que você já saiba tudo
o projeto existe também para aprender. Travar três horas calado é o único erro de
verdade.
