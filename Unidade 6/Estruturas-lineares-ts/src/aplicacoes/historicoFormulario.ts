import { AlteracaoCampo } from "../dominio/AlteracaoCampo";
import { ArrayStack } from "../estruturas/ArrayStack";
import { Stack } from "../estruturas/Stack";

const pilhaAlteracoes: Stack<AlteracaoCampo> = new ArrayStack<AlteracaoCampo>();
function aplicarAlteracao(alteracao: AlteracaoCampo): void{
    pilhaAlteracoes.push(alteracao);
}
function desfazerUltimaAlteracao(): void{
    const ultima = pilhaAlteracoes.pop();
    if (!ultima){
        console.log("Nenhuma alteração para desfazer.")
        return;
    }
    console.log(`Desfazendo campo ${ultima.campo}`);
}

const historicoRotas: Stack<string> = new ArrayStack<string>();
function navegarPara(rota: string): void{
    historicoRotas.push(rota);
    console.log(`Navegando para ${rota}`);
}
function voltar(): void{
    const rotaAnterior = historicoRotas.pop();
    if(!rotaAnterior){
        console.log("Não há rota anterior.");
        return;
    }
    console.log(`Voltando para ${rotaAnterior}`);
}
navegarPara("/inicio");
navegarPara("/cadastro");
voltar();
voltar();

console.log("--- Testando Histórico de Formulário ---")
aplicarAlteracao({campo: "nome", valorAnterior: "", valorNovo: "João"});
aplicarAlteracao({campo: "email", valorAnterior: "", valorNovo: "joao@email.com"});
desfazerUltimaAlteracao();
desfazerUltimaAlteracao();
desfazerUltimaAlteracao();