import { COURSES, type Course } from './data'

export interface Grafo {
  // Disciplina → disciplinas exigidas antes dela.
  prerequisitos: Map<string, string[]>

  // Disciplina → disciplinas que dependem dela.
  dependentes: Map<string, string[]>
}

export function criarGrafo(cursos: readonly Course[]): Grafo {
  const prerequisitos = new Map<string, string[]>()
  const dependentes = new Map<string, string[]>()

  // Cria um vértice para cada disciplina.
  for (const curso of cursos) {
    if (prerequisitos.has(curso.id)) {
      throw new Error(`Código de disciplina duplicado: ${curso.id}`)
    }

    prerequisitos.set(curso.id, [])
    dependentes.set(curso.id, [])
  }

  // Cria as conexões entre os vértices.
  for (const curso of cursos) {
    for (const requisito of new Set(curso.prereqs)) {
      if (!prerequisitos.has(requisito)) {
        throw new Error(
          `A disciplina ${curso.id} exige um pré-requisito inexistente: ${requisito}`,
        )
      }

      prerequisitos.get(curso.id)!.push(requisito)
      dependentes.get(requisito)!.push(curso.id)
    }
  }

  return { prerequisitos, dependentes }
}

export const grafoDisciplinas = criarGrafo(COURSES)