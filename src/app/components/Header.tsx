import { Film, Ticket } from "lucide-react";
import { useNavigate } from "react-router";

export function Header() {
  const navigate = useNavigate();
  return (
    <header className="sticky top-0 z-50 bg-[#0a0a12]/90 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <button onClick={() => navigate("/")} className="flex items-center gap-2 cursor-pointer">
          <div className="bg-primary rounded-lg p-1.5">
            <Film className="w-5 h-5 text-white" />
          </div>
          <span className="text-white tracking-wide">CinePT</span>
        </button>
        <div className="flex items-center gap-2 text-muted-foreground">
          <Ticket className="w-4 h-4" />
          <span className="hidden sm:inline text-[0.85rem]">Bilhetes Online</span>
        </div>
      </div>
    </header>
  );
}
