import { createContext, useContext, useState, ReactNode } from "react";
import { AssentoState, criarAssentosIniciais, AssentoStatus } from "./store";

interface CinemaContextType {
  assentos: AssentoState;
  filmeEscolhido: number | null;
  assentosSelecionados: number[];
  formaPagamento: string | null;
  setFilmeEscolhido: (id: number) => void;
  toggleAssento: (assentoId: number) => void;
  setFormaPagamento: (forma: string) => void;
  confirmarCompra: () => void;
  resetar: () => void;
}

const CinemaContext = createContext<CinemaContextType | null>(null);

export function useCinema() {
  const ctx = useContext(CinemaContext);
  if (!ctx) throw new Error("useCinema must be inside CinemaProvider");
  return ctx;
}

export function CinemaProvider({ children }: { children: ReactNode }) {
  const [assentos, setAssentos] = useState<AssentoState>(criarAssentosIniciais);
  const [filmeEscolhido, setFilmeEscolhido] = useState<number | null>(null);
  const [assentosSelecionados, setAssentosSelecionados] = useState<number[]>([]);
  const [formaPagamento, setFormaPagamento] = useState<string | null>(null);

  const toggleAssento = (assentoId: number) => {
    if (!filmeEscolhido) return;
    const status = assentos[filmeEscolhido][assentoId];
    if (status === "Ocupado") return;

    if (status === "Selecionado") {
      setAssentos((prev) => ({
        ...prev,
        [filmeEscolhido]: { ...prev[filmeEscolhido], [assentoId]: "Livre" },
      }));
      setAssentosSelecionados((prev) => prev.filter((s) => s !== assentoId));
    } else {
      setAssentos((prev) => ({
        ...prev,
        [filmeEscolhido]: { ...prev[filmeEscolhido], [assentoId]: "Selecionado" },
      }));
      setAssentosSelecionados((prev) => [...prev, assentoId]);
    }
  };

  const confirmarCompra = () => {
    if (!filmeEscolhido) return;
    setAssentos((prev) => {
      const updated = { ...prev, [filmeEscolhido]: { ...prev[filmeEscolhido] } };
      assentosSelecionados.forEach((id) => {
        updated[filmeEscolhido!][id] = "Ocupado";
      });
      return updated;
    });
  };

  const resetar = () => {
    setFilmeEscolhido(null);
    setAssentosSelecionados([]);
    setFormaPagamento(null);
  };

  return (
    <CinemaContext.Provider
      value={{
        assentos,
        filmeEscolhido,
        assentosSelecionados,
        formaPagamento,
        setFilmeEscolhido,
        toggleAssento,
        setFormaPagamento,
        confirmarCompra,
        resetar,
      }}
    >
      {children}
    </CinemaContext.Provider>
  );
}
