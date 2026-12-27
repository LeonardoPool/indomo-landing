import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { WhatsappFloat } from "@/components/layout/WhatsappFloat";
import { RollingTextButton } from "@/components/ui/RollingTextButton";

export const metadata: Metadata = {
  title: "Página no encontrada",
};

export default function NotFound() {
  return (
    <>
      <Navbar variant="solid" />
      <main className="flex min-h-[calc(100vh-118px)] flex-col items-center justify-center bg-surface-white px-5 pt-28 pb-20 text-center lg:pt-36">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-4">
          <p className="type-faq-h4 text-ink-primary">Página no encontrada</p>
          <h1 className="type-display-404 text-ink-primary">404</h1>
          <p className="type-body-lg max-w-2xl text-ink-muted">
            Parece que la página que buscabas no pudo ser encontrada. Estamos
            trabajando para solucionar el problema
          </p>
          <div className="pt-4">
            <RollingTextButton
              label="Regresar al inicio"
              variant="dark"
              href="/"
            />
          </div>
        </div>
      </main>
      <Footer />
      <WhatsappFloat />
    </>
  );
}
