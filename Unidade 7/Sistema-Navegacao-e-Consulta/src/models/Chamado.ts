// Define o estado possível de um chamado.
type StatusChamado = "ABERTO" | "EM_ATENDIMENTO" | "FINALIZADO";

// Define o formato do chamado.
export interface Chamado {
  readonly id: number;
  descricao: string;
  status: StatusChamado;
}
