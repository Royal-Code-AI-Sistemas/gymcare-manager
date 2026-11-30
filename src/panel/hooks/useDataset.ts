/*
| Le quem ja esta logado (e o que esta ligado) do dataset que o shell Blade injeta no HTML.
|
| E o mesmo mecanismo nos dois paineis: o servidor JA sabe quem e o usuario e quais flags
| valem — a sessao Blade garantiu isso antes de renderizar. Pedir de novo por GraphQL faria a
| sidebar abrir vazia e um destino desligado piscar antes de sumir.
|
| O `rootId` e o unico ponto que difere entre os paineis (`#cms-root`, `#admin-root`), e e por
| isso que ele e parametro. O resto do contrato — JSON com `name`/`role` e o mapa de flags — e
| o mesmo, e por isso mora aqui.
*/
export type DatasetUser = {
  id: number
  name: string
  role: string
}

export function readDatasetUser(rootId: string): DatasetUser | null {
  const raw = document.getElementById(rootId)?.dataset.user
  if (!raw) return null
  try {
    return JSON.parse(raw) as DatasetUser
  } catch {
    return null
  }
}

/*
| Le as flags do dataset, com merge sobre `padrao`.
|
| LIGADO e o default de quem nao sabe. Se o dataset faltar (HTML antigo em cache, shell mudado
| sem este arquivo), o painel abre inteiro em vez de abrir vazio. Um menu sem itens e
| indistinguivel de painel quebrado; um menu completo com uma tela que responde por feature
| fora pelo menos diz onde procurar.
*/
export function readDatasetFeatures<T extends Record<string, boolean>>(
  rootId: string,
  padrao: T,
): T {
  const raw = document.getElementById(rootId)?.dataset.features
  if (!raw) return padrao
  try {
    return { ...padrao, ...(JSON.parse(raw) as Partial<T>) }
  } catch {
    return padrao
  }
}
