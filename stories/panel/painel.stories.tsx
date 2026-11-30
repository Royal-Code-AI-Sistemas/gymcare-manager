import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'
import { Palette } from 'lucide-react'
import { PanelShell, type NavGroup } from '../../src/panel/layout'
import {
  Badge,
  Button,
  Callout,
  Card,
  CardHeader,
  Cell,
  Chip,
  DataTable,
  EmptyState,
  ErrorState,
  Field,
  LoadingState,
  PageHeader,
  ProgressBar,
  Row,
  SelectField,
  StatCard,
  Tabs,
  TextareaField,
  ToggleRow,
} from '../../src/panel/ui'

/*
| O catalogo do design system que os paineis consomem — a linguagem da area do aluno.
|
| Cada cartao mostra uma primitiva NO SEU PAPEL, nao uma grade de variantes: a regra que importa
| e a semantica (lima = acao principal, azul = salvar, branco = secundario), e ela so aparece
| quando o botao esta dentro do contexto em que e usado.
*/
const meta = {
  title: 'Design system/Painel',
  parameters: { layout: 'fullscreen' },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

const grupos: NavGroup[] = [
  { title: 'GERAL', items: [{ label: 'Dashboard', href: '/dashboard' }] },
  {
    title: 'OPERAÇÃO',
    items: [
      { label: 'Alunos', href: '/alunos' },
      { label: 'Suporte', href: '/suporte', badge: 3 },
      { label: 'Certificados', href: '/certificados', indent: true },
    ],
  },
  { title: 'SISTEMA', items: [{ label: 'Design system', href: '/design-system', icone: Palette }] },
]

const aluno = { id: 1, name: 'Ana Souza', role: 'admin' }

export const Componentes: Story = {
  render: () => {
    const [aba, setAba] = useState<'todos' | 'ativos'>('todos')
    const [ligado, setLigado] = useState(true)
    return (
      <PanelShell
        navGroups={grupos}
        activeHref="/dashboard"
        trilha={[{ label: 'Operação' }]}
        brandSubtitle="ACADEMY · ADMIN"
        user={aluno}
        onNavigate={() => undefined}
      >
        <PageHeader
          titulo="Alunos"
          descricao="Alunos cadastrados — clique numa linha para ver o perfil completo."
          acoes={
            <>
              <Button variante="secundario">Exportar</Button>
              <Button variante="primario">Novo aluno</Button>
            </>
          }
        />

        <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard rotulo="ALUNOS" valor={1240} sub="Cadastrados" />
          <StatCard rotulo="MATRÍCULAS ATIVAS" valor={312} tom="roxo" sub="Em andamento agora" />
          <StatCard rotulo="CONCLUSÃO" valor="68%" barra={68} sub="Média da base" />
          <StatCard rotulo="CERTIFICADOS" valor={97} sub="Emitidos" />
        </div>

        <div className="mb-6 flex flex-wrap items-center gap-3">
          <Tabs
            abas={[
              { valor: 'todos', label: 'Todos' },
              { valor: 'ativos', label: 'Ativos' },
            ]}
            ativa={aba}
            onChange={setAba}
            aria-label="Recorte da lista"
          />
          <Badge tom="verde">PUBLICADO</Badge>
          <Badge tom="cinza">RASCUNHO</Badge>
          <Badge tom="conquista">EM REVISÃO</Badge>
          <Badge tom="roxo">AZUL</Badge>
          <Chip>Manutenção</Chip>
          <Chip variante="adicionar">+ skill</Chip>
        </div>

        <div className="mb-6">
          <DataTable
            aria-label="Alunos"
            colunas={[
              { chave: 'nome', titulo: 'NOME' },
              { chave: 'email', titulo: 'E-MAIL' },
              { chave: 'prog', titulo: 'PROGRESSO' },
            ]}
            template="1.4fr 1.4fr 1fr"
          >
            <Row href="#">
              <Cell>
                <span className="font-bold">Ana Souza</span>
              </Cell>
              <Cell>
                <span className="text-gc-texto-suave">ana@exemplo.com</span>
              </Cell>
              <Cell>
                <ProgressBar valor={82} />
              </Cell>
            </Row>
            <Row onClick={() => undefined}>
              <Cell>
                <span className="font-bold">Bruno Lima</span>
              </Cell>
              <Cell>
                <span className="text-gc-texto-suave">bruno@exemplo.com</span>
              </Cell>
              <Cell>
                <ProgressBar valor={41} tom="verde" />
              </Cell>
            </Row>
          </DataTable>
        </div>

        <div className="mb-6 grid gap-4 lg:grid-cols-3">
          <Card>
            <CardHeader titulo="Botões" />
            <div className="flex flex-wrap gap-2.5">
              <Button variante="primario">Ação principal</Button>
              <Button variante="primario">Salvar</Button>
              <Button variante="secundario">Secundário</Button>
            </div>
          </Card>
          <Card>
            <CardHeader titulo="Configuração" />
            <ToggleRow
              titulo="Liberação sequencial"
              descricao="A aula só abre depois da anterior."
              ligado={ligado}
              onChange={setLigado}
            />
          </Card>
          <Callout kicker="DICA RÁPIDA">
            O lima é cor de <strong>ação</strong>, nunca de texto.
          </Callout>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <Card>
            <CardHeader titulo="Campos" />
            <div className="flex flex-col gap-3">
              <Field label="Nome" placeholder="Ana Souza" />
              <Field label="E-mail" placeholder="ana@exemplo.com" erro="E-mail já cadastrado" />
              <SelectField label="Papel">
                <option>Aluno</option>
                <option>Instrutor</option>
              </SelectField>
              <TextareaField label="Observações" rows={2} />
            </div>
          </Card>
          <div className="flex flex-col gap-4">
            <Card>
              <CardHeader titulo="Carregando" />
              <LoadingState linhas={2} />
            </Card>
            <ErrorState detalhe="network error" />
            <EmptyState
              titulo="Nenhum aluno"
              descricao="Os alunos aparecem aqui depois do primeiro cadastro."
              acao={<Button variante="primario">Cadastrar</Button>}
            />
          </div>
        </div>
      </PanelShell>
    )
  },
}
