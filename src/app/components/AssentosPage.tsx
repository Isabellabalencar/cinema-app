import { useNavigate } from "react-router";
import { ArrowLeft } from "lucide-react";
import { filmes, AssentoStatus } from "../store";
import { useCinema } from "../context";
import { motion } from "motion/react";

function SeatButton({ id, status, onClick }: { id: number; status: AssentoStatus; onClick: () => void }) {
  const base = "w-9 h-9 sm:w-10 sm:h-10 rounded-lg text-[0.75rem] transition-all cursor-pointer";
  const styles: Record<AssentoStatus, string> = {
    Livre: "bg-secondary text-muted-foreground hover:bg-primary/30 hover:text-white border border-white/10",
    Ocupado: "bg-muted/50 text-muted-foreground/40 cursor-not-allowed line-through",
    Selecionado: "bg-primary text-white shadow-lg shadow-primary/30",
  };
  return (
    <button className={`${base} ${styles[status]}`} onClick={onClick} disabled={status === "Ocupado"}>
      {id}
    </button>
  );
}

export function AssentosPage() {
  const navigate = useNavigate();
  const { filmeEscolhido, assentos, assentosSelecionados, toggleAssento } = useCinema();

  if (!filmeEscolhido) {
    navigate("/");
    return null;
  }

  const filme = filmes.find((f) => f.id === filmeEscolhido)!;
  const seatsMap = assentos[filmeEscolhido];

  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      <button onClick={() => navigate("/")} className="flex items-center gap-2 text-muted-foreground hover:text-white mb-6 cursor-pointer">
        <ArrowLeft className="w-4 h-4" /> Voltar
      </button>

      <div className="flex items-center gap-4 mb-8">
        <img src={filme.imagem} alt={filme.titulo} className="w-16 h-16 rounded-lg object-cover" />
        <div>
          <h2 className="text-white">{filme.titulo}</h2>
          <p className="text-muted-foreground text-[0.8rem]">{filme.duracao} &middot; {filme.genero}</p>
        </div>
      </div>

      {/* Screen */}
      <div className="mb-8">
        <div className="w-3/4 mx-auto h-2 bg-gradient-to-r from-transparent via-primary/60 to-transparent rounded-full mb-2" />
        <p className="text-center text-muted-foreground text-[0.7rem] tracking-widest uppercase">Ecrã</p>
      </div>

      {/* Seats grid: 4 columns x 5 rows */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="grid grid-cols-5 sm:grid-cols-10 gap-2 justify-items-center mb-8"
      >
        {Array.from({ length: 20 }, (_, i) => i + 1).map((id) => (
          <SeatButton key={id} id={id} status={seatsMap[id]} onClick={() => toggleAssento(id)} />
        ))}
      </motion.div>

      {/* Legend */}
      <div className="flex justify-center gap-6 mb-8 text-[0.75rem]">
        <span className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-secondary border border-white/10" /> Livre
        </span>
        <span className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-primary" /> Selecionado
        </span>
        <span className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-muted/50" /> Ocupado
        </span>
      </div>

      {/* Summary */}
      <div className="bg-card rounded-xl border border-white/5 p-5">
        <div className="flex justify-between items-center mb-3">
          <span className="text-muted-foreground text-[0.85rem]">Assentos selecionados:</span>
          <span className="text-white">
            {assentosSelecionados.length > 0
              ? assentosSelecionados.sort((a, b) => a - b).join(", ")
              : "Nenhum"}
          </span>
        </div>
        <div className="flex justify-between items-center mb-5">
          <span className="text-muted-foreground text-[0.85rem]">Total:</span>
          <span className="text-primary text-[1.1rem]">{(assentosSelecionados.length * 7).toFixed(2)} &euro;</span>
        </div>
        <button
          disabled={assentosSelecionados.length === 0}
          onClick={() => navigate("/pagamento")}
          className="w-full py-3 rounded-xl bg-primary text-white disabled:opacity-30 disabled:cursor-not-allowed hover:bg-primary/80 transition-colors cursor-pointer"
        >
          Continuar para Pagamento
        </button>
      </div>
    </div>
  );
}
