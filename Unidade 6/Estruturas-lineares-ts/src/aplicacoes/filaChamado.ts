import { Chamado } from "../dominio/Chamado";
import { IndexQueue } from "../estruturas/IndexQueue";
import { Queue } from "../estruturas/Queue";

const filaAtendimentoChamados: Queue<Chamado>= new IndexQueue<Chamado>();
function registrarChamado(chamado: Chamado): void{
    filaAtendimentoChamados.enqueue(chamado);
}
function atenderProximoChamado(): void{
    const proximo = filaAtendimentoChamados.dequeue();
    if (!proximo){
        console.log("Nenhum chamado na fila.");
        return;
    }
    console.log(`Atendendo chamado #${proximo.id}: ${proximo.descricao}`);
}

console.log("--- Registro de Chamados ---");
registrarChamado({id: 100, descricao: "Trancamento de matrícula"});
registrarChamado({id: 101, descricao: "Revisão de certificados"});

console.log("--- Atendimento de Chamados ---");
atenderProximoChamado();
atenderProximoChamado();
atenderProximoChamado();