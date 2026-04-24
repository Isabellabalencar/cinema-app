import { useNavigate } from "react-router";
import { Clock, Tag, Star } from "lucide-react";
import { filmes } from "../store";
import { useCinema } from "../context";
import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function FilmesPage() {
  const navigate = useNavigate();
  const { setFilmeEscolhido } = useCinema();

  const handleSelect = (id: number) => {
    setFilmeEscolhido(id);
    navigate("/assentos");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* Hero */}
      <div className="relative rounded-2xl overflow-hidden mb-10 h-[280px] sm:h-[360px]">
        <ImageWithFallback
          src={filmes[0].imagem}
          alt="Cinema"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a12] via-[#0a0a12]/60 to-transparent" />
        <div className="absolute bottom-0 left-0 p-6 sm:p-10">
          <p className="text-primary tracking-widest uppercase text-[0.75rem] mb-2">Bem-vindo ao</p>
          <h1 className="text-white text-[2rem] sm:text-[2.8rem] tracking-tight">CinePT</h1>
          <p className="text-white/60 mt-2 max-w-md text-[0.9rem]">
            Escolha o seu filme e reserve os melhores lugares. Sessões disponíveis todos os dias!
          </p>
        </div>
      </div>

      {/* Movies */}
      <h2 className="text-white mb-6">Em Cartaz</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filmes.map((filme, i) => (
          <motion.div
            key={filme.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="bg-card rounded-xl overflow-hidden border border-white/5 hover:border-primary/40 transition-all group cursor-pointer"
            onClick={() => handleSelect(filme.id)}
          >
            <div className="relative h-48 overflow-hidden">
              <ImageWithFallback
                src={filme.imagem}
                alt={filme.titulo}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
              <div className="absolute top-3 right-3 bg-primary/90 text-white text-[0.7rem] px-2 py-0.5 rounded-full">
                {filme.classificacao}
              </div>
            </div>
            <div className="p-4">
              <h3 className="text-white mb-2 group-hover:text-primary transition-colors">{filme.titulo}</h3>
              <p className="text-muted-foreground text-[0.8rem] mb-3 line-clamp-2">{filme.sinopse}</p>
              <div className="flex items-center gap-4 text-muted-foreground text-[0.75rem]">
                <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{filme.duracao}</span>
                <span className="flex items-center gap-1"><Tag className="w-3.5 h-3.5" />{filme.genero}</span>
              </div>
              <div className="mt-3 flex items-center justify-between">
                <span className="flex items-center gap-1 text-yellow-400 text-[0.8rem]">
                  <Star className="w-3.5 h-3.5 fill-yellow-400" />
                  {(4 + Math.random()).toFixed(1)}
                </span>
                <span className="text-primary text-[0.85rem]">7,00 &euro;</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
