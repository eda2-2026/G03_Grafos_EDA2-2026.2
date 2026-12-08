export type Status = 'done' | 'planned' | 'available' | 'blocked'

export interface Course {
  id: string
  title: string
  credits: number
  sem: number
  row: number
  optional?: boolean
  done?: boolean
  prereqs: string[]
  slots?: string[]
  ementa: string
}

export const SEMESTERS = ['1º Sem', '2º Sem', '3º Sem', '4º Sem', '5º Sem', '6º Sem', '7º Sem', '8º Sem', '9º Sem', '10º Sem']

export const COURSES: Course[] = [
  { id: "MAT0025", title: "Cálculo 1", credits: 6, sem: 0, row: 0, done: true, prereqs: [], ementa: "Limites, continuidade, derivadas e integrais de funções de uma variável, com aplicações." },
  { id: "CIC0004", title: "Algoritmos e Programação de Computadores", credits: 6, sem: 0, row: 1, done: true, prereqs: [], ementa: "Lógica de programação, estruturas de controle, funções, vetores e resolução de problemas computacionais." },
  { id: "FGA0168", title: "Desenho Industrial Assistido por Computador", credits: 6, sem: 0, row: 2, done: true, prereqs: [], ementa: "Desenho técnico, normas de representação, projeções e modelagem com ferramentas CAD." },
  { id: "FGA0302", title: "Engenharia e Ambiente", credits: 4, sem: 0, row: 3, done: true, prereqs: [], ementa: "Relação entre engenharia, sustentabilidade, impactos ambientais e responsabilidade socioambiental." },
  { id: "FGA0163", title: "Introdução à Engenharia", credits: 2, sem: 0, row: 4, done: true, prereqs: [], ementa: "Panorama das engenharias, atuação profissional, ética e vida acadêmica na universidade." },
  { id: "MAT0026", title: "Cálculo 2", credits: 6, sem: 1, row: 0, done: true, prereqs: ["MAT0025"], ementa: "Integrais impróprias, séries, funções de várias variáveis, derivadas parciais e integrais múltiplas." },
  { id: "IFD0171", title: "Física 1", credits: 4, sem: 1, row: 1, done: true, prereqs: [], ementa: "Cinemática, leis de Newton, trabalho, energia, momento linear e rotações." },
  { id: "IFD0173", title: "Física 1 Experimental", credits: 2, sem: 1, row: 2, done: true, prereqs: [], ementa: "Atividades de laboratório sobre medidas, incertezas, movimento e conservação de energia." },
  { id: "MAT0031", title: "Introdução à Álgebra Linear", credits: 4, sem: 1, row: 3, done: true, prereqs: [], ementa: "Matrizes, sistemas lineares, espaços vetoriais, transformações lineares e autovalores." },
  { id: "FGA0157", title: "Probabilidade e Estatística Aplicada à Engenharia", credits: 4, sem: 1, row: 4, done: true, prereqs: ["MAT0025"], ementa: "Probabilidade, variáveis aleatórias, distribuições, estimação e testes de hipóteses." },
  { id: "FGA0084", title: "Desenvolvimento de Software", credits: 4, sem: 1, row: 5, done: true, prereqs: ["CIC0004"], ementa: "Introdução ao desenvolvimento de software em equipe, controle de versão e práticas básicas de projeto." },
  { id: "FGA0160", title: "Métodos Numéricos para Engenharia", credits: 4, sem: 2, row: 0, done: true, prereqs: ["MAT0026"], ementa: "Zeros de funções, sistemas lineares, interpolação, integração numérica e equações diferenciais." },
  { id: "FGA0133", title: "Engenharia Econômica", credits: 4, sem: 2, row: 1, done: true, prereqs: [], ementa: "Matemática financeira, análise de investimentos, custos e viabilidade econômica de projetos." },
  { id: "FGA0164", title: "Humanidades e Cidadania", credits: 4, sem: 2, row: 2, done: true, prereqs: [], ementa: "Reflexão sobre cidadania, diversidade, direitos humanos e o papel social da tecnologia." },
  { id: "FGA0073", title: "Teoria da Eletrônica Digital 1", credits: 4, sem: 2, row: 3, done: true, prereqs: ["MAT0031"], ementa: "Sistemas de numeração, álgebra booleana, circuitos combinacionais e sequenciais." },
  { id: "FGA0071", title: "Prática de Eletrônica Digital 1", credits: 2, sem: 2, row: 4, done: true, prereqs: [], ementa: "Montagem e teste em laboratório de circuitos digitais combinacionais e sequenciais." },
  { id: "FGA0158", title: "Orientação a Objetos", credits: 4, sem: 2, row: 5, done: true, prereqs: ["CIC0004"], ementa: "Classes, herança, polimorfismo, encapsulamento, interfaces e padrões de projeto básicos." },
  { id: "FGA0085", title: "Matemática Discreta 1", credits: 4, sem: 2, row: 6, done: true, prereqs: [], ementa: "Lógica proposicional, conjuntos, relações, funções, indução e contagem." },
  { id: "FGA0307", title: "Gestão da Produção e Qualidade", credits: 4, sem: 3, row: 0, done: true, prereqs: ["FGA0133"], ementa: "Planejamento e controle da produção, indicadores, gestão da qualidade e melhoria contínua." },
  { id: "FGA0312", title: "Métodos de Desenvolvimento de Software", credits: 4, sem: 3, row: 1, done: true, prereqs: ["FGA0158"], ementa: "Processos de software, métodos ágeis e tradicionais, ciclo de vida e gestão do desenvolvimento." },
  { id: "FGA0146", title: "Estruturas de Dados 1", credits: 4, sem: 3, row: 2, done: true, prereqs: ["CIC0004"], ementa: "Listas, pilhas, filas, árvores, tabelas hash e análise de complexidade de algoritmos." },
  { id: "FGA0142", title: "Fundamentos de Arquiteturas de Computadores", credits: 4, sem: 3, row: 3, done: true, prereqs: ["FGA0073", "FGA0071"], ementa: "Organização de processadores, hierarquia de memória, entrada e saída e linguagem de montagem." },
  { id: "FGA0108", title: "Matemática Discreta 2", credits: 4, sem: 3, row: 4, done: true, prereqs: ["FGA0085"], ementa: "Teoria dos grafos, árvores, recorrências, relações de ordem e estruturas algébricas." },
  { id: "FGA0303", title: "Projeto Integrador de Engenharia 1", credits: 4, sem: 3, row: 6, done: true, prereqs: [], ementa: "Projeto interdisciplinar em equipe, da definição do problema à prototipação de uma solução." },
  { id: "FGA0173", title: "Interação Humano Computador", credits: 4, sem: 4, row: 0, done: true, prereqs: ["FGA0312"], ementa: "Princípios de usabilidade, design centrado no usuário, prototipação e avaliação de interfaces." },
  { id: "FGA0313", title: "Requisitos de Software", credits: 4, sem: 4, row: 1, done: true, prereqs: ["FGA0312"], ementa: "Elicitação, análise, especificação, validação e gerenciamento de requisitos de software." },
  { id: "FGA0003", title: "Compiladores 1", credits: 4, sem: 4, row: 2, done: true, prereqs: ["FGA0146"], ementa: "Análise léxica, sintática e semântica, geração de código e otimização." },
  { id: "FGA0170", title: "Fundamentos de Sistemas Operacionais", credits: 4, sem: 4, row: 3, done: true, prereqs: ["FGA0142"], ementa: "Processos, threads, escalonamento, sincronização, memória virtual e sistemas de arquivos." },
  { id: "FGA0137", title: "Sistemas de Banco de Dados 1", credits: 4, sem: 4, row: 4, done: true, prereqs: ["FGA0146"], ementa: "Modelagem relacional, álgebra relacional, SQL, normalização e projeto de bancos de dados." },
  { id: "FGA0030", title: "Estruturas de Dados 2", credits: 4, sem: 4, row: 5, done: true, prereqs: ["FGA0146"], ementa: "Árvores balanceadas, grafos, algoritmos de ordenação avançados e indexação." },
  { id: "FGA0315", title: "Qualidade de Software 1", credits: 4, sem: 5, row: 0, prereqs: ["FGA0307"], slots: ["Seg 08h", "Qua 08h"], ementa: "Conceitos de qualidade, normas, modelos de maturidade, métricas e garantia da qualidade de software." },
  { id: "FGA0314", title: "Testes de Software", credits: 4, sem: 5, row: 1, prereqs: ["FGA0313"], slots: ["Ter 08h", "Qui 08h"], ementa: "Testes unitários, de integração e de sistema, técnicas caixa-preta e caixa-branca, automação." },
  { id: "FGA0208", title: "Arquitetura e Desenho de Software", credits: 4, sem: 5, row: 2, prereqs: ["FGA0313", "FGA0003"], slots: ["Sex 08h", "Sex 10h"], ementa: "Estilos arquiteturais, padrões de projeto, decisões de design, documentação e avaliação de arquitetura." },
  { id: "FGA0211", title: "Fundamentos de Redes de Computadores", credits: 4, sem: 5, row: 3, prereqs: ["FGA0170"], slots: ["Seg 10h", "Qua 10h"], ementa: "Modelo em camadas, TCP/IP, roteamento, camada de enlace, aplicações e segurança de redes." },
  { id: "FGA0060", title: "Sistemas de Banco de Dados 2", credits: 4, sem: 5, row: 4, prereqs: ["FGA0137"], slots: ["Ter 10h", "Qui 10h"], ementa: "Processamento de transações, controle de concorrência, recuperação, otimização de consultas e NoSQL." },
  { id: "FGA0124", title: "Projeto e Análise de Algoritmos", credits: 4, sem: 5, row: 5, prereqs: ["FGA0030"], slots: ["Seg 14h", "Qua 14h"], ementa: "Técnicas de projeto (divisão e conquista, programação dinâmica, gulosos), análise e NP-completude." },
  { id: "FGA0242", title: "Técnicas de Programação em Plataformas Emergentes", credits: 4, sem: 6, row: 0, prereqs: ["FGA0315", "FGA0208"], ementa: "Desenvolvimento para plataformas móveis, web e nuvem, com foco em arquiteturas e ferramentas emergentes." },
  { id: "FGA0210", title: "Paradigmas de Programação", credits: 4, sem: 6, row: 1, prereqs: ["FGA0208"], ementa: "Paradigmas funcional, lógico, concorrente e orientado a objetos, e seus modelos de execução." },
  { id: "FGA0103", title: "Fundamentos de Sistemas Embarcados", credits: 4, sem: 6, row: 2, prereqs: ["FGA0211"], ementa: "Microcontroladores, sensores e atuadores, sistemas de tempo real e programação embarcada." },
  { id: "FGA0244", title: "Programação para Sistemas Paralelos e Distribuídos", credits: 4, sem: 6, row: 3, prereqs: ["FGA0211"], ementa: "Programação concorrente, threads, MPI, GPUs e modelos de sistemas distribuídos." },
  { id: "FGA0316", title: "Engenharia de Produto de Software", credits: 4, sem: 7, row: 0, prereqs: ["FGA0242"], ementa: "Gestão de produto, modelos de negócio, validação de mercado e evolução de produtos de software." },
  { id: "FGA0317", title: "Gerência de Configuração e Evolução de Software", credits: 4, sem: 7, row: 1, prereqs: ["FGA0210"], ementa: "Controle de versões, builds, integração e entrega contínuas, manutenção e evolução de software." },
  { id: "FGA0288", title: "Estágio Supervisionado", credits: 14, sem: 7, row: 5, prereqs: ["FGA0244"], ementa: "Atividade profissional supervisionada em organização, com relatório e avaliação final." },
  { id: "FGA0287", title: "Trabalho de Conclusão de Curso 1", credits: 4, sem: 8, row: 5, prereqs: ["FGA0316"], ementa: "Elaboração do projeto de pesquisa ou desenvolvimento do trabalho de conclusão de curso." },
  { id: "FGA0304", title: "Projeto Integrador de Engenharia 2", credits: 6, sem: 8, row: 6, prereqs: ["FGA0303"], ementa: "Continuação do projeto interdisciplinar com desenvolvimento, integração e validação da solução." },
  { id: "FGA0318", title: "Atividade de Extensão em Engenharia de Software", credits: 3, sem: 9, row: 0, prereqs: ["FGA0304"], ementa: "Projeto de extensão universitária aplicando a engenharia de software a demandas da comunidade." },
  { id: "FGA0290", title: "Trabalho de Conclusão de Curso 2", credits: 6, sem: 9, row: 5, prereqs: ["FGA0287"], ementa: "Execução, redação e defesa pública do trabalho de conclusão de curso." },
  { id: "OPT-01", title: "Optativa", credits: 4, sem: 6, row: 4, optional: true, prereqs: [], ementa: "Disciplina optativa escolhida pelo estudante para complementar a formação em áreas de interesse do curso." },
  { id: "OPT-02", title: "Optativa", credits: 4, sem: 6, row: 5, optional: true, prereqs: [], ementa: "Disciplina optativa escolhida pelo estudante para complementar a formação em áreas de interesse do curso." },
  { id: "OPT-03", title: "Optativa", credits: 4, sem: 7, row: 4, optional: true, prereqs: [], ementa: "Disciplina optativa escolhida pelo estudante para complementar a formação em áreas de interesse do curso." },
  { id: "OPT-04", title: "Optativa", credits: 4, sem: 8, row: 2, optional: true, prereqs: [], ementa: "Disciplina optativa escolhida pelo estudante para complementar a formação em áreas de interesse do curso." },
  { id: "OPT-05", title: "Optativa", credits: 4, sem: 8, row: 3, optional: true, prereqs: [], ementa: "Disciplina optativa escolhida pelo estudante para complementar a formação em áreas de interesse do curso." },
  { id: "OPT-06", title: "Optativa", credits: 4, sem: 8, row: 4, optional: true, prereqs: [], ementa: "Disciplina optativa escolhida pelo estudante para complementar a formação em áreas de interesse do curso." },
  { id: "OPT-07", title: "Optativa", credits: 4, sem: 9, row: 3, optional: true, prereqs: [], ementa: "Disciplina optativa escolhida pelo estudante para complementar a formação em áreas de interesse do curso." },
  { id: "OPT-08", title: "Optativa", credits: 4, sem: 9, row: 4, optional: true, prereqs: [], ementa: "Disciplina optativa escolhida pelo estudante para complementar a formação em áreas de interesse do curso." },
]

export const INITIAL_PLAN = ['FGA0315', 'FGA0314', 'FGA0211', 'FGA0060']
export const SELECTED_DEFAULT = 'FGA0208'
export const TOTAL_CREDITS = COURSES.reduce((s, c) => s + c.credits, 0)

export const byId = Object.fromEntries(COURSES.map((c) => [c.id, c])) as Record<string, Course>

export function getStatus(c: Course, planned: Set<string>): Status {
  if (c.done) return 'done'
  if (planned.has(c.id)) return 'planned'
  return c.prereqs.every((p) => byId[p].done) ? 'available' : 'blocked'
}

export const STATUS_LABEL: Record<Status, string> = {
  done: 'Concluída',
  planned: 'Planejada',
  available: 'Disponível',
  blocked: 'Bloqueada',
}

export function normalize(s: string) {
  return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
}

// Layout do grafo
export const LANE_W = 176
export const LANE_GAP = 6
export const PAD = 20
export const NODE_W = 148
export const NODE_H = 96
export const ROW_H = 108
export const TOP = 68
export const WORLD_W = PAD * 2 + LANE_W * 10 + LANE_GAP * 9
export const WORLD_H = TOP + 6 * ROW_H + NODE_H + 36

export const laneX = (sem: number) => PAD + sem * (LANE_W + LANE_GAP)
export const nodeX = (c: Course) => laneX(c.sem) + (LANE_W - NODE_W) / 2
export const nodeY = (c: Course) => TOP + c.row * ROW_H
