import { useNavigate } from "react-router";
import { CheckCircle, Download, Home } from "lucide-react";
import { filmes, VALOR_BILHETE } from "../store";
import { useCinema } from "../context";
import { motion } from "motion/react";

export function ReciboPage() {
  const navigate = useNavigate();
  const { filmeEscolhido, assentosSelecionados, formaPagamento, resetar } = useCinema();

  if (!filmeEscolhido) {
    navigate("/");
    return null;
  }

  const filme = filmes.find((f) => f.id === filmeEscolhido)!;
  const total = assentosSelecionados.length * VALOR_BILHETE;
  const codigoCompra = `CPT-${Date.now().toString(36).toUpperCase()}`;

  const handleVoltar = () => {
    resetar();
    navigate("/");
  };

  return (
    <div className="max-w-lg mx-auto px-4 py-10">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="text-center mb-8"
      >
        <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
        <h2 className="text-white mb-1">Compra Confirmada!</h2>
        <p className="text-muted-foreground text-[0.85rem]">Os seus bilhetes foram reservados com sucesso.</p>
      </motion.div>

      {/* Receipt card */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="bg-card rounded-2xl border border-white/5 overflow-hidden"
      >
        {/* Header dashed */}
        <div className="bg-primary/10 p-5 text-center border-b border-dashed border-white/10">
          <p className="text-primary tracking-widest uppercase text-[0.7rem] mb-1">Nota Fiscal</p>
          <p className="text-white text-[1.2rem]">CinePT</p>
          <p className="text-muted-foreground text-[0.7rem] mt-1">{codigoCompra}</p>
        </div>

        <div className="p-5 space-y-3 text-[0.85rem]">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Filme</span>
            <span className="text-white text-right max-w-[60%]">{filme.titulo}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Duração</span>
            <span className="text-white">{filme.duracao}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Assentos</span>
            <span className="text-white">{assentosSelecionados.sort((a, b) => a - b).join(", ")}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Qtd. Bilhetes</span>
            <span className="text-white">{assentosSelecionados.length}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Valor unitário</span>
            <span className="text-white">{VALOR_BILHETE.toFixed(2)} &euro;</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Pagamento</span>
            <span className="text-white">{formaPagamento}</span>
          </div>
          <div className="border-t border-dashed border-white/10 pt-3 flex justify-between">
            <span className="text-white">Total</span>
            <span className="text-primary text-[1.2rem]">{total.toFixed(2)} &euro;</span>
          </div>
        </div>

        <div className="px-5 pb-5 pt-2 text-center text-muted-foreground text-[0.7rem]">
          <p>Apresente este comprovativo na bilheteira.</p>
          <p>Obrigado pela sua compra!</p>
        </div>
      </motion.div>

      <div className="flex gap-3 mt-6">
        <button
          onClick={handleVoltar}
          className="flex-1 py-3 rounded-xl bg-secondary text-white hover:bg-secondary/80 transition-colors flex items-center justify-center gap-2 cursor-pointer"
        >
          <Home className="w-4 h-4" /> Início
        </button>
      </div>
    </div>
  );
}
