import type { Metadata } from "next";
import Button from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Nosotros | MetalPrest Group",
  description:
    "Conoce la historia de MetalPrest Group: 40 años de experiencia en soluciones de ingeniería metalmecánica en Cartagena, Zona Franca y Barrancabermeja.",
};

export default function NosotrosPage() {
  return (
    <>
      <section className="relative pt-32 pb-20 bg-dark">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30"
          style={{
            backgroundImage: "url('/images/nosotros_planta_exterior.jpg')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark/90 to-dark" />
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <nav className="text-gray-mid text-sm mb-6 font-body">
            <a href="/" className="hover:text-primary transition-colors">
              Inicio
            </a>
            <span className="mx-2">&gt;</span>
            <span className="text-white">Nosotros</span>
          </nav>
          <h1 className="font-heading font-bold text-5xl md:text-6xl lg:text-7xl text-white">
            NUESTRA HISTORIA
          </h1>
        </div>
      </section>

      <section className="py-24 bg-gray-light">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-primary font-body font-medium text-sm uppercase tracking-[3px]">
                QUIÉNES SOMOS
              </span>
              <div className="w-[60px] h-[3px] bg-primary mt-4 mb-8" />
              <p className="text-dark/80 text-lg leading-relaxed mb-6">
                MetalPrest Group es una empresa colombiana con más de 40 años
                de experiencia en el sector metalmecánico e industrial. Fundada
                en Cartagena, hemos crecido para servir a la industria nacional
                e internacional desde nuestras sedes en Cartagena, Zona Franca y
                Barrancabermeja.
              </p>
              <p className="text-dark/80 text-lg leading-relaxed">
                Nuestra filosofía se basa en la confiabilidad: ofrecemos
                soluciones de ingeniería que nuestros clientes pueden respaldar
                con resultados medibles, cumplimiento de estándares
                internacionales y un equipo humano comprometido.
              </p>
            </div>
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-full h-full border-4 border-primary" />
              <div
                className="relative aspect-[4/3] bg-cover bg-center"
                style={{
                  backgroundImage:
                    "url('/images/nosotros_equipo_cartagena.jpg')",
                }}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-primary font-body font-medium text-sm uppercase tracking-[3px]">
              NUESTRA FILOSOFÍA
            </span>
            <h2 className="font-heading font-bold text-4xl md:text-5xl text-dark mt-4">
              MISIÓN, VISIÓN Y VALORES
            </h2>
            <div className="w-[60px] h-[3px] bg-primary mt-6 mx-auto" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gray-light p-10 text-center">
              <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center bg-primary/10">
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#C8D400"
                  strokeWidth="2"
                >
                  <path d="M12 2L2 7l10 5 10-5-10-5z" />
                  <path d="M2 17l10 5 10-5" />
                  <path d="M2 12l10 5 10-5" />
                </svg>
              </div>
              <h3 className="font-heading font-bold text-xl text-dark mb-4">
                MISIÓN
              </h3>
              <p className="text-dark/70 text-sm leading-relaxed">
                Proveer soluciones de ingeniería metalmecánica de alta precisión
                y confiabilidad a la industria colombiana, contribuyendo al
                desarrollo productivo del país.
              </p>
            </div>
            <div className="bg-gray-light p-10 text-center">
              <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center bg-primary/10">
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#C8D400"
                  strokeWidth="2"
                >
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </div>
              <h3 className="font-heading font-bold text-xl text-dark mb-4">
                VISIÓN
              </h3>
              <p className="text-dark/70 text-sm leading-relaxed">
                Ser el aliado estratégico preferido de la industria en Colombia
                y la región, reconocidos por nuestra excelencia técnica, calidad
                certificada y servicio integral.
              </p>
            </div>
            <div className="bg-gray-light p-10 text-center">
              <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center bg-primary/10">
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#C8D400"
                  strokeWidth="2"
                >
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
              </div>
              <h3 className="font-heading font-bold text-xl text-dark mb-4">
                VALORES
              </h3>
              <p className="text-dark/70 text-sm leading-relaxed">
                Confiabilidad · Calidad · Innovación · Compromiso · Seguridad ·
                Trabajo en equipo
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-dark text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-primary font-body font-medium text-sm uppercase tracking-[3px]">
              PRESENCIA NACIONAL
            </span>
            <h2 className="font-heading font-bold text-4xl md:text-5xl mt-4">
              NUESTRAS SEDES
            </h2>
            <div className="w-[60px] h-[3px] bg-primary mt-6 mx-auto" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-dark-alt p-8 border-t-3 border-primary">
              <h3 className="font-heading font-bold text-xl text-primary mb-2">
                Cartagena (HQ)
              </h3>
              <p className="text-gray-mid text-sm">
                Bosque Transv. 54 N°28-100
                <br />
                Sector Ceballos
                <br />
                Tel: 6673777
              </p>
            </div>
            <div className="bg-dark-alt p-8 border-t-3 border-primary">
              <h3 className="font-heading font-bold text-xl text-primary mb-2">
                Zona Franca
              </h3>
              <p className="text-gray-mid text-sm">
                Zona Franca Industrial
                <br />
                Cartagena
              </p>
            </div>
            <div className="bg-dark-alt p-8 border-t-3 border-primary">
              <h3 className="font-heading font-bold text-xl text-primary mb-2">
                Barrancabermeja
              </h3>
              <p className="text-gray-mid text-sm">
                Operaciones en sitio
                <br />
                Magdalena Medio
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
