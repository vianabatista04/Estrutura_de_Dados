import { Queue } from "./collections/Queue";
import { InMemoryRepository } from "./repositories/InMemoryRepository";
import { NumericBST } from "./trees/NumericBST";
import { UndirectedGraph } from "./graphs/UndirectedGraph";
import { AcademicResultCache } from "./cache/AcademicResultCache";
import { Estudante } from "./models/Estudante";
import { Chamado } from "./models/Chamado";


const studentRepository = new InMemoryRepository<string, Estudante>();
const ticketRepository = new InMemoryRepository<number, Chamado>();

studentRepository.save("2026003", { matricula: "2026003", nome: "Carla Lima", curso: "TADS" });
studentRepository.save("2026001", { matricula: "2026001", nome: "Ana Silva", curso: "TADS" });
studentRepository.save("2026005", { matricula: "2026005", nome: "Diego Santos", curso: "Redes" });
studentRepository.save("2026002", { matricula: "2026002", nome: "Bruno Souza", curso: "TADS" });
studentRepository.save("2026004", { matricula: "2026004", nome: "Elisa Rocha", curso: "Redes" });

ticketRepository.save(101, { id: 101, descricao: "Conta bloqueada", status: "ABERTO" });
ticketRepository.save(102, { id: 102, descricao: "Acesso ao laboratório", status: "EM_ATENDIMENTO" });

const est1 = studentRepository.findById("2026001");
const est2 = studentRepository.findById("9999999");
const ch1 = ticketRepository.findById(101);
const ch2 = ticketRepository.findById(999);


const setoresUnicos=new Set<string>([
  "PORTARIA",
  "PÁTIO",
  "DIATINF",
  "BIBLIOTECA",
  "LABORATÓRIOS",
  "AUDITÓRIO",
  "RESTAURANTE",
  "GINÁSIO",
]);

const tamanhoAntes=setoresUnicos.size;
setoresUnicos.add("DIATINF");
const tamanhoAlterado=setoresUnicos.size !== tamanhoAntes;


const bst = new NumericBST();
bst.insert(2026003);
bst.insert(2026001);
bst.insert(2026005);
bst.insert(2026002);
bst.insert(2026004);

const insercaoDuplicada = bst.insert(2026001);



interface ResultadoConsulta {
  readonly matricula: string;
  readonly media: number;
  readonly consultadoEm: Date;
}

const resultCache = new AcademicResultCache<string, ResultadoConsulta>();
let consultasNaFonte = 0;

function consultarResultadoNaFonte(matricula: string): ResultadoConsulta {
  consultasNaFonte++;
  return {
    matricula,
    media: 8.4,
    consultadoEm: new Date(),
  };
}

function consultarResultado(matricula: string): ResultadoConsulta {
  const armazenado = resultCache.get(matricula);
  if (armazenado !== undefined) {
    return armazenado;
  }
  const resultado = consultarResultadoNaFonte(matricula);
  resultCache.set(matricula, resultado);
  return resultado;
}

const r1 = consultarResultado("2026001");
const r2 = consultarResultado("2026001");


const campusGraph = new UndirectedGraph<string>();
setoresUnicos.forEach((setor) => campusGraph.addVertex(setor));

campusGraph.addEdge("PORTARIA", "PÁTIO");
campusGraph.addEdge("PÁTIO", "DIATINF");
campusGraph.addEdge("PÁTIO", "BIBLIOTECA");
campusGraph.addEdge("DIATINF", "LABORATÓRIOS");
campusGraph.addEdge("BIBLIOTECA", "AUDITÓRIO");
campusGraph.addEdge("AUDITÓRIO", "RESTAURANTE");
campusGraph.addEdge("RESTAURANTE", "PÁTIO");

const ordemBfs = campusGraph.breadthFirst("PORTARIA", new Queue<string>());
const rotaExistente = campusGraph.shortestUnweightedPath("PORTARIA", "LABORATÓRIOS", new Queue<string>());
const rotaInexistente = campusGraph.shortestUnweightedPath("PORTARIA", "GINÁSIO", new Queue<string>());

console.log("\n=== REPOSITÓRIOS ===");
console.log(`Estudante 2026001: ${est1 ? `${est1.nome} (${est1.curso})` : "não encontrado"}`);
console.log(`Estudante 9999999: ${est2 ? `${est2.nome} (${est2.curso})` : "não encontrado"}`);
console.log(`Chamado 101: ${ch1 ? `${ch1.descricao} [${ch1.status}]` : "não encontrado"}`);
console.log(`Chamado 999: ${ch2 ? `${ch2.descricao} [${ch2.status}]` : "não encontrado"}`);

console.log("\n=== SETORES E SET ===");
console.log(`Setores únicos: ${setoresUnicos.size}`);
console.log(`Duplicar DIATINF alterou o tamanho? : ${tamanhoAlterado}`);

console.log("\n=== ÍNDICE BST ===");
console.log(`Matrículas em ordem: ${bst.inOrder().join(", ")}`);
console.log(`Altura: ${bst.height()}`);
console.log(`Contém 2026004? ${bst.contains(2026004)}`);
console.log(`Inserção duplicada aceita? ${insercaoDuplicada}`);

console.log("\n=== CACHE ===");
console.log(`Primeira consulta: média ${r1.media}`);
console.log(`Segunda consulta: média ${r2.media}`);
console.log(`Consultas à fonte: ${consultasNaFonte}`);
console.log(`Métricas: ${JSON.stringify(resultCache.getMetrics())}`);
const invalidado = resultCache.invalidate("2026001");
console.log(`Cache invalidado? ${invalidado}`);
console.log(`Cache possui 2026001? ${resultCache.has("2026001")}`);

console.log("\n=== GRAFO E BFS ===");
console.log(`Ordem BFS: ${ordemBfs.join(" -> ")}`);
console.log(`Rota existente: ${rotaExistente ? rotaExistente.join(" -> ") : "não encontrada"}`);
console.log(`Rota inexistente: ${rotaInexistente ? rotaInexistente.join(" -> ") : "não encontrada"}`);