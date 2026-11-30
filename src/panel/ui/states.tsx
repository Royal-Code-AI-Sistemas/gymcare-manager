import { Card } from './card'
import { Button } from './button'

/*
| Carregando e erro.
|
| Havia TRES padroes de carga e DOIS de erro (vermelho de duas familias diferentes). Pior: telas
| que nao tratavam nenhum dos dois exibiam o estado VAZIO durante a carga e na falha de rede —
| "nao existe nada" era o que o usuario lia quando a API estava fora.
*/

/** Blocos lavanda pulsando com a altura da linha real — nao um "Carregando…" que desloca o layout. */
export function LoadingState({ linhas = 4 }: { linhas?: number }) {
  return (
    <div className="flex flex-col gap-2" aria-busy="true" aria-live="polite">
      <span className="sr-only">Carregando…</span>
      {Array.from({ length: linhas }, (_, i) => (
        <div
          key={i}
          className="h-14 animate-[gcpulse_1.2s_ease-in-out_infinite] rounded-2xl bg-gc-lavanda"
        />
      ))}
    </div>
  )
}

/*
| O erro NAO mostra `error.message`.
|
| Telas imprimiam `Erro: {error.message}` cru — o usuario via mensagem de servidor GraphQL em vez
| de instrucao, e nao tinha o que fazer com ela. Aqui a mensagem tecnica vai para o console e a
| tela oferece a unica acao util: tentar de novo.
*/
export function ErrorState({
  titulo = 'Não foi possível carregar',
  descricao = 'A conexão com o servidor falhou. Nada do seu trabalho foi perdido.',
  detalhe,
  onRetry,
}: {
  titulo?: string
  descricao?: string
  /** Mensagem crua do GraphQL/rede. Vai para o console, nunca para a tela. */
  detalhe?: string
  onRetry?: () => void
}) {
  if (detalhe) console.error('[panel]', detalhe)
  return (
    <Card className="text-center">
      <h3 className="text-lg font-bold text-gc-erro">{titulo}</h3>
      <p className="mx-auto mt-2 max-w-[34em] text-sm leading-[1.4] text-gc-texto-suave">
        {descricao}
      </p>
      {onRetry && (
        <Button variante="secundario" tamanho="sm" onClick={onRetry} className="mt-4">
          Tentar de novo
        </Button>
      )}
    </Card>
  )
}
