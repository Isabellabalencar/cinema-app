// Cinema data store mirroring the Python backend structure

export interface Filme {
  id: number;
  titulo: string;
  imagem: string;
  duracao: string;
  genero: string;
  classificacao: string;
  sinopse: string;
}

export const filmes: Filme[] = [
  {
    id: 1,
    titulo: "Os Vingadores",
    imagem: "https://images.unsplash.com/photo-1758179761862-9c6c1978ad6b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdmVuZ2VycyUyMG1vdmllJTIwcG9zdGVyJTIwZGFya3xlbnwxfHx8fDE3NzQ2NDUyNDd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    duracao: "2h 23min",
    genero: "Ação / Ficção Científica",
    classificacao: "M/12",
    sinopse: "Os heróis mais poderosos da Terra unem forças para enfrentar uma ameaça que nenhum deles conseguiria deter sozinho.",
  },
  {
    id: 2,
    titulo: "Os Vingadores - Era de Ultron",
    imagem: "https://images.unsplash.com/photo-1760954185931-40d5b65fbb86?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXBlcmhlcm8lMjBhY3Rpb24lMjBtb3ZpZXxlbnwxfHx8fDE3NzQ2NDUyNDd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    duracao: "2h 21min",
    genero: "Ação / Ficção Científica",
    classificacao: "M/12",
    sinopse: "Quando Tony Stark tenta reativar um programa de manutenção da paz, as coisas dão errado e os Vingadores enfrentam Ultron.",
  },
  {
    id: 3,
    titulo: "Capitão América - Guerra Civil",
    imagem: "https://images.unsplash.com/photo-1571249457679-43d486e76193?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlcGljJTIwYmF0dGxlJTIwc2NlbmUlMjBtb3ZpZXxlbnwxfHx8fDE3NzQ2NDUyNDh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    duracao: "2h 27min",
    genero: "Ação / Aventura",
    classificacao: "M/12",
    sinopse: "Os Vingadores dividem-se em duas fações lideradas por Steve Rogers e Tony Stark numa guerra ideológica.",
  },
  {
    id: 4,
    titulo: "Os Vingadores - Guerra Infinita",
    imagem: "https://images.unsplash.com/photo-1768582870566-d1ea815a7545?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3ZpZSUyMHRoZWF0ZXIlMjBwb3Bjb3JuJTIwbmlnaHR8ZW58MXx8fHwxNzc0NjQ1MjQ4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    duracao: "2h 29min",
    genero: "Ação / Ficção Científica",
    classificacao: "M/12",
    sinopse: "Os Vingadores enfrentam Thanos, que procura reunir as seis Joias do Infinito para controlar o universo.",
  },
  {
    id: 5,
    titulo: "Os Vingadores - Endgame",
    imagem: "https://images.unsplash.com/photo-1759230766134-e3ff1c27d20e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaW5lbWElMjB0aGVhdGVyJTIwZGFyayUyMHJlZCUyMHNlYXRzfGVufDF8fHx8MTc3NDY0NTI0N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    duracao: "3h 01min",
    genero: "Ação / Ficção Científica",
    classificacao: "M/12",
    sinopse: "Após os eventos devastadores, os Vingadores restantes reúnem-se pela última vez para desfazer as ações de Thanos.",
  },
];

export type AssentoStatus = "Livre" | "Ocupado" | "Selecionado";

export interface AssentoState {
  [filmeId: number]: { [assentoId: number]: AssentoStatus };
}

// Initialize all seats as "Livre" (20 seats per movie)
export function criarAssentosIniciais(): AssentoState {
  const assentos: AssentoState = {};
  for (let filmeId = 1; filmeId <= 5; filmeId++) {
    assentos[filmeId] = {};
    for (let assentoId = 1; assentoId <= 20; assentoId++) {
      assentos[filmeId][assentoId] = "Livre";
    }
  }
  // Pre-occupy some seats for realism
  assentos[1][3] = "Ocupado";
  assentos[1][7] = "Ocupado";
  assentos[1][15] = "Ocupado";
  assentos[2][5] = "Ocupado";
  assentos[2][12] = "Ocupado";
  assentos[4][1] = "Ocupado";
  assentos[4][8] = "Ocupado";
  assentos[4][19] = "Ocupado";
  assentos[5][4] = "Ocupado";
  assentos[5][10] = "Ocupado";
  assentos[5][16] = "Ocupado";
  assentos[5][20] = "Ocupado";
  return assentos;
}

export const formasPagamento = [
  { id: 1, nome: "Cartão de Crédito/Débito", icon: "CreditCard" },
  { id: 2, nome: "MB WAY", icon: "Smartphone" },
  { id: 3, nome: "Multibanco", icon: "Landmark" },
];

export const VALOR_BILHETE = 7; // EUR
