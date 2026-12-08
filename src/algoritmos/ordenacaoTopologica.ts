import type { Grafo } from '../grafo'

export interface ResultadoOrdenacaoTopologica {
  ordem: string[]
  niveis: Map<string, number>
  possuiCiclo: boolean
}

export function ordenarTopologicamente(
  grafo: Grafo,
): ResultadoOrdenacaoTopologica {
  const grauEntrada = new Map<string, number>()
  const niveis = new Map<string, number>()

  grafo.prerequisitos.forEach((prerequisitos, disciplinaId) => {
    grauEntrada.set(disciplinaId, prerequisitos.length)
    niveis.set(disciplinaId, 0)
  })

  const fila = [...grauEntrada.entries()]
    .filter(([, grau]) => grau === 0)
    .map(([disciplinaId]) => disciplinaId)

  const ordem: string[] = []

  for (let inicio = 0; inicio < fila.length; inicio++) {
    const atual = fila[inicio]
    ordem.push(atual)

    for (const dependente of grafo.dependentes.get(atual) ?? []) {
      const novoNivel = (niveis.get(atual) ?? 0) + 1
      niveis.set(dependente, Math.max(niveis.get(dependente) ?? 0, novoNivel))

      const grauRestante = (grauEntrada.get(dependente) ?? 0) - 1
      grauEntrada.set(dependente, grauRestante)

      if (grauRestante === 0) {
        fila.push(dependente)
      }
    }
  }

  return {
    ordem,
    niveis,
    possuiCiclo: ordem.length !== grafo.prerequisitos.size,
  }
}
