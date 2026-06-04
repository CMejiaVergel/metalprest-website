import Link from "next/link";
import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="min-h-[80vh] flex items-center justify-center bg-dark">
      <div className="text-center max-w-2xl mx-auto px-6">
        <div className="text-primary font-heading font-bold text-[120px] md:text-[180px] leading-none">
          404
        </div>
        <h1 className="font-heading font-bold text-3xl md:text-4xl text-white mt-4">
          PÁGINA NO ENCONTRADA
        </h1>
        <p className="text-gray-mid text-lg mt-4 max-w-md mx-auto">
          La página que buscas no existe o ha sido movida. Por favor, verifica
          la URL o vuelve al inicio.
        </p>
        <div className="mt-8">
          <Button href="/" variant="primary">
            VOLVER AL INICIO →
          </Button>
        </div>
      </div>
    </section>
  );
}
