# @gymcare/ui

Design system de painéis web da Gymcare. Padroniza a UI de todos os painéis administrativos da empresa em uma única lib React + Tailwind CSS.

## Storybook

Documentação visual de todos os componentes:

- **https://royal-code-ai-sistemas.github.io/gymcare-manager/**

Local: `npm run storybook` (abre em http://localhost:6006)

## Instalação

Dependência via git:

```json
"@gymcare/ui": "git+ssh://git@github.com/Royal-Code-AI-Sistemas/gymcare-manager.git#v1.4.2"
```

```bash
npm install
```

## Uso

```tsx
import '@gymcare/ui/styles.css'
import { AppShell, Topbar, StatCard, type NavGroup } from '@gymcare/ui'

const groups: NavGroup[] = [
  { title: 'GERAL', items: [{ label: 'Início', href: '/', active: true }] },
  { title: 'OPERAÇÃO', items: [{ label: 'Alunos', href: '/alunos' }] },
]

export function Dashboard() {
  return (
    <AppShell
      groups={groups}
      brandTitle="GYMCARE"
      brandSubtitle="ACADEMY · PANEL"
      topbar={<Topbar crumb="Início" />}
    >
      <StatCard title="Receita" value="R$ 45.200" />
    </AppShell>
  )
}
```

## Dark mode

A lib já vem com o tema escuro. Para ativar, adicione a classe `.dark` no `<html>` (ou o
atributo `[data-theme='dark']`, padrão dos layouts do Academy):

```html
<html class="dark">
```

## Componentes

- **UI**: Button, Badge, Card, Input, Dialog, Sheet, DropdownMenu, Select, Tabs, Table, Tooltip, Alert, Label, Separator, Skeleton
- **Layout**: AppShell, Sidebar, Topbar, PageHeader
- **Dashboard**: StatCard, StatusBadge, DataTable, Pagination, EmptyState

## Dois entrypoints

A lib tem dois contratos, e a escolha entre eles é do painel, não de quem escreve a tela:

| Import | O que é | API |
|---|---|---|
| `@gymcare/ui` | Primitivas genéricas (shadcn sobre Radix), gráficos, tabelas de dados, sobreposições | `variant`, `title`, `data` |
| `@gymcare/ui/panel` | **O design system dos painéis** — a linguagem da área do aluno, com paleta `gc-*` | `variante`, `titulo`, `colunas` |

O `panel` é o caminho recomendado para telas novas de painel. Ele traz `PanelShell` (sidebar
**branca recolhível** + topo com busca/sino/avatar + crumb + slot de ações + barra inferior no
mobile), as primitivas (Button, Badge, Card, StatCard, ProgressBar, Toggle, Chip, EmptyState,
DataTable + TableCard, Tabs, PageHeader, Field/Select/Textarea/Search, Callout, Modal, States), os
hooks (`useConfirm`, `useToast`, `readDatasetUser`, `readDatasetFeatures`) e a paleta `gc-*` em
`@theme` — consumida como `bg-gc-roxo`, `text-gc-texto-suave` etc.

**A referência visual é a área do aluno** (`/inicio`, `/cursos`, `/perfil` do Academy), não o
painel de conteúdo. A primeira versão do `panel` copiou a linguagem do `/cms` (sidebar preta, lima
sobre preto, cards retos) e ela não é a linguagem do produto.

```tsx
import '@gymcare/ui/styles.css'
import { PanelShell, PageHeader, Button, StatCard } from '@gymcare/ui/panel'
```

### Regras do design

- **Uma ação principal (roxo) por tela.** O roxo é a cor de ação; dois botões roxos na mesma tela
  anulam o destaque dos dois. O lima é **destaque**, nunca texto sobre branco (1.16:1).
- **A cor codifica o papel**, não o gosto: `primario` = roxo, `secundario` = branco com borda,
  `escuro` = pílula preta com círculo lima (CTA de herói), `destrutivo` = branco que inverte no
  hover, `fantasma` = ação terciária.
- **Card é `rounded-[22px]` com borda `#E7DFF0` e sombra macia** — a borda e a sombra andam juntas:
  sombra sozinha desaparece no fundo `#F6F6F6`, borda sozinha parece colada.
- **Erro de sistema ≠ erro de campo.** `ErrorState` é falha de carregamento e nunca imprime
  `error.message` na tela (vai para o console); erro de campo é borda vermelha + mensagem abaixo.
- **Estado vazio tem saída.** `EmptyState` recebe uma `acao` sempre que existir próximo passo.
- **O shell é um só.** Nenhuma tela monta sidebar, topo ou largura: tudo vem do `PanelShell`, e a
  tela contribui pelo shell context (`useCrumbFolha`, `useSeloSalvo`, `AcoesDaTela`).

## Desenvolvimento

```bash
npm install
npm run storybook    # dev com hot reload
npm run build        # gera dist/ (JS + tipos + styles.css)
npm run typecheck
```

## Publicação

O `dist/` é commitado no repositório — os consumidores instalam a versão via tag git (ex.: `#v1.4.0`). O Storybook é publicado automaticamente no GitHub Pages a cada push na `main` (workflow em `.github/workflows/storybook.yml`).

### Política de versionamento

**Versões sobem DEVAGAR, em degraus pequenos (patch).** Cada mudança na lib incrementa o patch
da versão atual (1.4.0 → 1.4.1 → 1.4.2 → …) — não pular para minor/major sem decisão explícita.
A próxima versão a publicar é **1.4.3**.

O entrypoint `panel` entrou na **1.4.2** com a linguagem da área do aluno.

### Publicando uma versão

O consumo é pelo **tarball do release**, não pelo repositório git: o build do Academy roda em uma
imagem `node:alpine` sem `git`, então uma dependência `git+ssh://` quebra o `npm ci` com
`spawn git ENOENT`. O tarball é baixado como arquivo por https, com `integrity` no lock — funciona
em qualquer build, sem chave SSH.

```bash
# 1. versão no package.json + dist/ commitado (política de versionamento acima)
npm run build && git add -A && git commit -m "vX.Y.Z: ..."
git tag -a vX.Y.Z -m "vX.Y.Z: ..."
git push origin <branch> && git push origin vX.Y.Z

# 2. artefato que os consumidores instalam
npm pack
gh release create vX.Y.Z gymcare-ui-X.Y.Z.tgz --title "vX.Y.Z — ..." --notes "..."
```

No consumidor:

```json
"@gymcare/ui": "https://github.com/Royal-Code-AI-Sistemas/gymcare-manager/releases/download/vX.Y.Z/gymcare-ui-X.Y.Z.tgz"
```

O `dist/` continua versionado para quem quiser ler o build; o release é o que o npm baixa.
