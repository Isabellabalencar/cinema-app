import { useNavigate } from "react-router";
import { ArrowLeft, CreditCard, Smartphone, Landmark, Check } from "lucide-react";
import { filmes, formasPagamento, VALOR_BILHETE } from "../store";
import { useCinema } from "../context";
import { motion } from "motion/react";

const icons: Record<string, React.ReactNode> = {
  CreditCard: <CreditCard className="w-5 h-5" />,
  Smartphone: <Smartphone className="w-5 h-5" />,
  Landmark: <Landmark className="w-5 h-5" />,
};

export function PagamentoPage() {
  const navigate = useNavigate();
  const { filmeEscolhido, assentosSelecionados, formaPagamento, setFormaPagamento, confirmarCompra } = useCinema();

  if (!filmeEscolhido || assentosSelecionados.length === 0) {
    navigate("/");
    return null;
  }

  const filme = filmes.find((f) => f.id === filmeEscolhido)!;
  const total = assentosSelecionados.length * VALOR_BILHETE;

  const handleConfirmar = () => {
    confirmarCompra();
    navigate("/recibo");
  };

  return (
    <div className="max-w-lg mx-auto px-4 py-6">
      <button onClick={() => navigate("/assentos")} className="flex items-center gap-2 text-muted-foreground hover:text-white mb-6 cursor-pointer">
        <ArrowLeft className="w-4 h-4" /> Voltar
      </button>

      <h2 className="text-white mb-6">Pagamento</h2>

      {/* Order summary */}
      <div className="bg-card rounded-xl border border-white/5 p-5 mb-6">
        <div className="flex items-center gap-3 mb-4">
          <img src={filme.imagem} alt={filme.titulo} className="w-12 h-12 rounded-lg object-cover" />
          <div>
            <p className="text-white text-[0.9rem]">{filme.titulo}</p>
            <p className="text-muted-foreground text-[0.75rem]">{filme.duracao}</p>
          </div>
        </div>
        <div className="space-y-2 text-[0.85rem]">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Assentos</span>
            <span className="text-white">{assentosSelecionados.sort((a, b) => a - b).join(", ")}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Qtd. bilhetes</span>
            <span className="text-white">{assentosSelecionados.length}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Preço unitário</span>
            <span className="text-white">{VALOR_BILHETE.toFixed(2)} &euro;</span>
          </div>
          <div className="border-t border-white/5 pt-2 flex justify-between">
            <span className="text-white">Total</span>
            <span className="text-primary text-[1.1rem]">{total.toFixed(2)} &euro;</span>
          </div>
        </div>
      </div>

      {/* Payment methods */}
      <h3 className="text-white mb-4">Forma de Pagamento</h3>
      <div className="space-y-3 mb-6">
        {formasPagamento.map((forma) => (
          <motion.button
            key={forma.id}
            whileTap={{ scale: 0.98 }}
            onClick={() => setFormaPagamento(forma.nome)}
            className={`w-full flex items-center gap-4 p-4 rounded-xl border transition-all cursor-pointer ${
              formaPagamento === forma.nome
                ? "border-primary bg-primary/10 text-white"
                : "border-white/5 bg-card text-muted-foreground hover:border-white/20"
            }`}
          >
            {icons[forma.icon]}
            <span className="flex-1 text-left">{forma.nome}</span>
            {formaPagamento === forma.nome && <Check className="w-4 h-4 text-primary" />}
          </motion.button>
        ))}
      </div>

      <button
        disabled={!formaPagamento}
        onClick={handleConfirmar}
        className="w-full py-3 rounded-xl bg-primary text-white disabled:opacity-30 disabled:cursor-not-allowed hover:bg-primary/80 transition-colors cursor-pointer"
      >
        Confirmar Compra
      </button>
    </div>
  );
}
