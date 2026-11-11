# Estruturas Lineares em TypeScript

Aplicação didática desenvolvida em **TypeScript** para implementação, gerenciamento e análise de desempenho das estruturas de dados lineares **Pilha (`Stack`)** e **Fila (`Queue`)** aplicadas a cenários do mundo real.
O projeto demonstra conceitos de contratos genéricos (`<T>`), encapsulamento de dados, controle de imutabilidade, tratamento seguro de tipos (`undefined`), além do benchmark qualitativo e quantitativo entre algoritmos com complexidades $\mathcal{O}(1)$ e $\mathcal{O}(n)$

## Requisitos

- Node.js
- npm

## Instalação

```bash
npm install
```

## Execução

```bash
# Executar a demonstração do Histórico do Formulário (Pilha)
npx ts-node src/aplicacoes/historicoFormulario.ts

# Executar a demonstração da Fila de Chamados de Suporte
npx ts-node src/aplicacoes/filaChamados.ts

# Executar o Benchmark de Desempenho (ShiftQueue vs IndexQueue)
npx ts-node src/aplicacoes/comparacaoFilas.ts

# Outros scripts disponíveis:
- npm run build: Compila os arquivos do projeto de src/ para dist/.
- npm run type-check: Executa a checagem estática de tipos via npx tsc --noEmit sem emitir arquivos de saída.
```

## Funcionalidades

- **Histórico de Formulário** (historicoFormulario.ts): Implementação de funcionalidade Undo (Desfazer) para dados de formulário (AlteracaoCampo) e navegação de rotas utilizando a classe genérica ArrayStack<T>.
- **Fila de Atendimento** (filaChamados.ts): Gerenciamento FIFO de chamados de suporte (Chamado) garantindo o atendimento ordenado através de IndexQueue<T>.
- **Benchmark Comparativo** (comparacaoFilas.ts): Análise de desempenho quantitativo utilizando console.time / performance.now() para demonstrar a degradação de performance do método .shift().

## ⚡ Análise de Complexidade Algorítmica

| Estrutura | Operação Principal | Complexidade Temporal | Justificativa Técnica |
| :--- | :--- | :---: | :--- |
| `ArrayStack` | `push` / `pop` | $\mathcal{O}(1)$ | As inserções e remoções ocorrem no final do array nativo (`push`/`pop`), operando em tempo constante amortizado. |
| `ShiftQueue` | `dequeue` | $\mathcal{O}(n)$ | O método `.shift()` remove o primeiro item e reordena os índices de todos os $n$ elementos restantes no array. |
| `IndexQueue` | `dequeue` | $\mathcal{O}(1)$ | Utiliza ponteiro lógico de índice (`inicio`), limpando a referência para `undefined` sem reindexar o array. |

> **Nota sobre o Benchmark:** A `ShiftQueue` foi mantida unicamente para demonstração empírica da degradação de desempenho. Em cenários reais com alto volume de operações, a `IndexQueue` garante tempo de resposta constante ($\mathcal{O}(1)$).

## Organização

- `src/estruturas/`: Interfaces genéricas (Stack.ts, Queue.ts) e implementações concretas (ArrayStack.ts, ShiftQueue.ts, IndexQueue.ts).
- `src/dominio/`: Modelos e DTOs da aplicação (AlteracaoCampo.ts, Chamado.ts).
- `src/aplicacoes/`: Módulos funcionais de teste, casos de uso reais e script de benchmark de desempenho.


## Limitações

- Os dados são mantidos em memória e são reinicializados quando o programa encerra.

## Autoria

Maria Clara Batista Viana Silva — TADS 2026.1 — 2026

