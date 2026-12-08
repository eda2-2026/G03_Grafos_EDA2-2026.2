import type { Grafo } from '../grafo'

export function obterPrerequisitosDFS(
  grafo: Grafo,
  disciplinaId: string,
): string[] {
  if (!grafo.prerequisitos.has(disciplinaId)) {
    throw new Error(`Disciplina inexistente: ${disciplinaId}`)
  }

  const visitados = new Set<string>([disciplinaId])
  const resultado: string[] = []
  const pilha = [disciplinaId]

  while (pilha.length > 0) {
    const atual = pilha.pop()!

    if (atual !== disciplinaId) {
      if (visitados.has(atual)) continue

      visitados.add(atual)
      resultado.push(atual)
    }

    const requisitos = grafo.prerequisitos.get(atual)!

    // Empilha em ordem inversa para visitar na ordem do cadastro.
    for (let i = requisitos.length - 1; i >= 0; i--) {
      if (!visitados.has(requisitos[i])) {
        pilha.push(requisitos[i])
      }
    }
  }

  return resultado
}