import { createBrowserRouter, Outlet } from "react-router";
import { Header } from "./components/Header";
import { FilmesPage } from "./components/FilmesPage";
import { AssentosPage } from "./components/AssentosPage";
import { PagamentoPage } from "./components/PagamentoPage";
import { ReciboPage } from "./components/ReciboPage";
import { CinemaProvider } from "./context";

function Root() {
  return (
    <CinemaProvider>
      <div className="min-h-screen bg-background text-foreground">
        <Header />
        <main className="pb-12">
          <Outlet />
        </main>
      </div>
    </CinemaProvider>
  );
}

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: FilmesPage },
      { path: "assentos", Component: AssentosPage },
      { path: "pagamento", Component: PagamentoPage },
      { path: "recibo", Component: ReciboPage },
    ],
  },
]);
