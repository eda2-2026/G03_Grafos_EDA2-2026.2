# G03_Grafos_EDA2_2026.2

## Alunos

| Matrícula | Nome |
| --- | --- |
| 241025944 | Ian Pedersoli Barbosa |
| 241012329 | Luiz Henrique Pallavicini |

## GrafoGrade — visualizador e planejador de disciplinas

O **GrafoGrade** é uma aplicação web para explorar a estrutura curricular de Engenharia de Software e planejar disciplinas para o próximo semestre. O currículo é representado por um **grafo direcionado**: cada vértice corresponde a uma disciplina e cada aresta indica uma relação de pré-requisito.

A aplicação oferece visualizações do grafo, da grade por semestre e de uma ordenação topológica. Também permite consultar os dados das disciplinas, identificar pré-requisitos diretos e indiretos, acompanhar créditos e simular quais disciplinas poderão ser desbloqueadas após o semestre planejado.

## Funcionalidades

### Barra superior

- **Progresso do curso:** créditos concluídos em relação ao total cadastrado.
- **Visualização em Grafo:** navegação pelas relações entre disciplinas.
- **Grade Semestral:** disciplinas organizadas nos dez semestres do currículo.
- **Ordenação Topológica:** sequência de disciplinas calculada pelo algoritmo de Kahn, com o nível de cada disciplina.
- **Simular Próximo Semestre:** estima quais disciplinas serão desbloqueadas após a conclusão das disciplinas planejadas.

### Painel de planejamento

- **Busca:** localiza disciplinas por nome ou código.
- **Filtros de status:** todas, concluídas, disponíveis e bloqueadas.
- **Filtros por tipo:** obrigatórias e optativas.
- **Planejamento:** lista as disciplinas selecionadas para o próximo semestre e permite removê-las.
- **Créditos e horários:** mostra a carga total planejada e indica conflitos entre horários cadastrados.

### Inspetor de disciplina

Ao selecionar uma disciplina, o painel apresenta código, créditos, semestre, horário, tipo, ementa, pré-requisitos diretos e indiretos e disciplinas desbloqueadas por ela. Também permite adicionar disciplinas disponíveis ao planejamento ou removê-las.

### Visualização em grafo

- As colunas representam os semestres.
- As arestas apontam do pré-requisito para a disciplina dependente.
- A seleção destaca a cadeia de pré-requisitos e as disciplinas desbloqueadas.
- É possível mover o grafo arrastando o fundo, ajustar o zoom pela roda do mouse ou pelos controles e navegar pelo minimapa.
- Busca e filtros atenuam os elementos que não correspondem aos critérios.

## Regras de status e planejamento

Os status são calculados a partir dos dados do currículo e do planejamento atual:

| Status | Regra |
| --- | --- |
| **Concluída** | A disciplina está marcada como concluída nos dados. |
| **Planejada** | A disciplina foi adicionada ao planejamento do próximo semestre. |
| **Disponível** | Todos os pré-requisitos estão concluídos. |
| **Bloqueada** | Existe ao menos um pré-requisito ainda não concluído. |

O planejamento é uma simulação local. Adicionar uma disciplina ao plano não a marca como concluída nem libera imediatamente as disciplinas que dependem dela. A simulação do próximo semestre considera o conjunto planejado para estimar os desbloqueios.

## Algoritmos e estruturas de dados

### Representação do currículo

Cada disciplina é registrada com código, nome, créditos, semestre, pré-requisitos e ementa. O grafo mantém duas listas de adjacência: pré-requisitos de cada disciplina e disciplinas dependentes de cada pré-requisito.

```ts
interface Grafo {
  prerequisitos: Map<string, string[]>
  dependentes: Map<string, string[]>
}
```

O grafo é construído a partir dos dados do currículo. A construção rejeita códigos duplicados e referências a pré-requisitos inexistentes; pré-requisitos repetidos são considerados uma única vez.

### Busca em profundidade — DFS

A DFS percorre iterativamente os pré-requisitos de uma disciplina usando uma pilha explícita e um conjunto de visitados. O resultado contém os pré-requisitos transitivos, evitando repetir disciplinas e excluindo a disciplina consultada.

Para `V` disciplinas e `E` relações de pré-requisito, o custo no pior caso é `O(V + E)` em tempo e `O(V)` em espaço.

### Ordenação topológica — algoritmo de Kahn

O algoritmo calcula o grau de entrada de cada disciplina e inicia uma fila com os vértices sem pré-requisitos. Ao processar cada disciplina, reduz o grau de entrada das dependentes e adiciona à fila aquelas cujos pré-requisitos já foram processados.

Além da ordem, calcula-se o nível de cada disciplina como o maior nível entre seus pré-requisitos mais um. Se a quantidade de disciplinas ordenadas for menor que a quantidade de vértices, o grafo contém um ciclo.

O custo é `O(V + E)` em tempo e `O(V)` em espaço, desconsiderando a representação do próprio grafo.

### Conflitos de horário

O planejamento compara os horários cadastrados para cada par de disciplinas planejadas. Disciplinas sem horários informados não geram conflito detectável.

## Organização do código

| Arquivo | Responsabilidade |
| --- | --- |
| `src/data.ts` | Dados das disciplinas, semestres, status e constantes de layout. |
| `src/grafo.ts` | Tipo do grafo, validação e construção a partir do currículo. |
| `src/algoritmos/dfs.ts` | Busca em profundidade dos pré-requisitos transitivos. |
| `src/algoritmos/ordenacaoTopologica.ts` | Ordenação topológica com o algoritmo de Kahn e cálculo de níveis. |
| `src/components/Graph.tsx` | Visualização interativa do grafo e minimapa. |
| `src/components/planningPanel.tsx` | Painel de planejamento da interface. |
| `src/components/Sidebar.tsx` | Busca, filtros, disciplinas planejadas, créditos e conflitos. |
| `src/components/Inspector.tsx` | Detalhes, relações e ações da disciplina selecionada. |
| `src/components/Header.tsx` | Navegação entre visualizações, progresso e simulação. |
| `src/App.tsx` | Estado da aplicação e integração dos componentes. |

## Como executar

Requisitos:

- **Node.js compatível com Vite 8** (Node.js 20.19+ ou 22.12+).
- **pnpm**.

```bash
git clone https://github.com/eda2-2026/G03_Grafos_EDA2-2026.2.git
cd G03_Grafos_EDA2-2026.2
pnpm install
pnpm dev
```

Abra o endereço exibido no terminal. A configuração padrão usa `http://localhost:8443`.

Para verificar os tipos e gerar uma versão de produção:

```bash
pnpm exec tsc --noEmit
pnpm build
```

Para servir a versão compilada localmente:

```bash
pnpm preview
```

No PowerShell, caso haja bloqueio de scripts, use `pnpm.cmd` no lugar de `pnpm`.

## Verificações manuais

1. Abra o modo **Visualização em Grafo**, selecione disciplinas e confira os destaques de pré-requisitos e dependentes.
2. Arraste o fundo, use o zoom e navegue pelo minimapa.
3. Pesquise um nome ou código e alterne filtros de status e tipo; os itens fora dos critérios devem ficar atenuados.
4. Adicione uma disciplina disponível ao plano e confira a atualização dos créditos; remova-a e confirme que o total é recalculado.
5. Selecione disciplinas com horários coincidentes cadastrados e confira o aviso de conflito.
6. Acione **Simular Próximo Semestre** e confira a mensagem com as disciplinas potencialmente desbloqueadas.
7. Abra **Grade Semestral** e confira a organização por semestre.
8. Abra **Ordenação Topológica** e verifique que cada pré-requisito aparece antes de suas dependentes. Em um grafo com ciclo, a interface deve indicar a detecção.
9. No inspetor, confira pré-requisitos diretos, indiretos e disciplinas desbloqueadas.

## Limitações

- Os dados do currículo e o planejamento inicial são definidos no código; a aplicação não consulta um sistema acadêmico.
- O planejamento é mantido somente em memória e é reiniciado ao recarregar a página.
- A simulação não realiza matrícula nem altera o currículo; ela apenas estima desbloqueios com base nos dados cadastrados.
- A detecção de conflitos depende da disponibilidade de horários no conjunto de dados.
- O filtro de optativas está disponível na interface, mas o conjunto curricular atual contém disciplinas obrigatórias.
- A interface foi projetada para uma área de visualização com largura mínima de 1280 px e pode exigir rolagem em telas menores.
- Não há suíte de testes automatizados configurada no projeto; as verificações disponíveis incluem checagem de tipos e build.

## Apresentação em vídeo

Link da apresentação: https://youtu.be/811cvL_JQA8.
