import Image from "next/image";
import Button from "@/components/ui/Button";

export default function AboutPreview() {
  return (
    <section className="bg-gray-light py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-primary font-body font-medium text-sm uppercase tracking-[3px]">
              QUIÉNES SOMOS
            </span>
            <h2 className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl text-dark mt-4 leading-tight">
              40 AÑOS HACIENDO PAÍS
              <br />
              CON SOLUCIONES DE INGENIERÍA
            </h2>
            <div className="w-[60px] h-[3px] bg-primary mt-6 mb-8" />
            <p className="text-dark/70 text-lg leading-relaxed">
              MetalPrest Group es una empresa colombiana especializada en
              soluciones de ingeniería basadas en la confiabilidad. Con más de
              cuatro décadas de experiencia, servimos a la industria desde
              Cartagena, Zona Franca y Barrancabermeja, siendo un aliado
              estratégico para el sector Oil & Gas, petroquímico, energético y
              de manufactura.
            </p>
            <div className="mt-8">
              <Button href="/nosotros" variant="outline-dark">
                CONOCER MÁS →
              </Button>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -top-4 -left-4 w-full h-full border-4 border-primary" />
            <div
              className="relative aspect-[3/2] bg-cover bg-center"
              style={{
                backgroundImage: "url('/images/nosotros_equipo_cartagena.jpg')",
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
