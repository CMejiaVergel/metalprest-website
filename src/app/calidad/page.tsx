import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Calidad | MetalPrest Group",
  description:
    "Compromiso con la calidad y mejora continua. Certificaciones ISO 9001, ISO 14001, ISO 45001, National Board y ASME.",
};

const certifications = [
  {
    logo: "/logos/calidad_bureau_veritas_logo.png",
    title: "ISO 9001:2015",
    subtitle: "Sistema de Gestión de Calidad",
    desc: "Garantía de procesos productivos bajo estándares internacionales de excelencia. Aseguramos la satisfacción plena de nuestros clientes mediante la mejora continua.",
  },
  {
    logo: "/logos/calidad_bureau_veritas_logo.png",
    title: "ISO 14001:2015",
    subtitle: "Sistema de Gestión Ambiental",
    desc: "Compromiso con la protección del medio ambiente y la sostenibilidad. Gestionamos responsablemente nuestros impactos ambientales.",
  },
  {
    logo: "/logos/calidad_bureau_veritas_logo.png",
    title: "ISO 45001:2018",
    subtitle: "Seguridad y Salud en el Trabajo",
    desc: "Seguridad de nuestros colaboradores, siempre. Implementamos los más altos estándares de seguridad laboral en todas nuestras operaciones.",
  },
  {
    logo: "/logos/calidad_national_board_logo.png",
    title: "National Board",
    subtitle: "Inspectores de Calderas",
    desc: "Certificación de la máxima autoridad en equipos a presión en Norteamérica. Inspección y certificación de calderas y recipientes a presión.",
  },
  {
    logo: "/logos/calidad_asme_logo.png",
    title: "ASME",
    subtitle: "Setting the Standard",
    desc: "American Society of Mechanical Engineers. Referencia mundial en ingeniería mecánica, garantizando diseños y fabricación según los más exigentes códigos internacionales.",
  },
];

export default function CalidadPage() {
  return (
    <>
      <section className="relative pt-32 pb-20 bg-dark">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30"
          style={{
            backgroundImage: "url('/images/calidad_iso_certificados.jpg')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark/90 to-dark" />
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <nav className="text-gray-mid text-sm mb-6 font-body">
            <a href="/" className="hover:text-primary transition-colors">
              Inicio
            </a>
            <span className="mx-2">&gt;</span>
            <span className="text-white">Calidad</span>
          </nav>
          <h1 className="font-heading font-bold text-5xl md:text-6xl lg:text-7xl text-white">
            COMPROMISO CON LA CALIDAD
          </h1>
          <p className="text-gray-mid text-xl mt-4 max-w-3xl">
            Certificados internacionalmente en los más altos estándares
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center mb-20">
            <span className="text-primary font-body font-medium text-sm uppercase tracking-[3px]">
              NUESTRO COMPROMISO
            </span>
            <h2 className="font-heading font-bold text-4xl md:text-5xl text-dark mt-4">
              COMPROMETIDOS CON LA CALIDAD
              <br />
              Y LA MEJORA CONTINUA
            </h2>
            <div className="w-[60px] h-[3px] bg-primary mt-6 mx-auto mb-8" />
            <p className="text-lg text-dark/80 leading-relaxed">
              En METALPREST estamos comprometidos con la calidad y la mejora
              continua de nuestros procesos y servicios, con el objetivo de
              asegurar la satisfacción plena de nuestros clientes.
            </p>
            <p className="text-lg text-dark/80 leading-relaxed mt-4">
              Fabricamos y gestionamos nuestro proceso productivo bajo los
              lineamientos de las normas ISO 9001 - ISO 14001 - ISO 45001,
              garantizando excelencia en calidad, responsabilidad ambiental y
              seguridad laboral.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {certifications.map((cert) => (
              <div
                key={cert.title}
                className="bg-gray-light p-8 text-center"
              >
                <div className="bg-white p-6 flex items-center justify-center h-24 mb-6">
                  <Image
                    src={cert.logo}
                    alt={cert.title}
                    width={130}
                    height={50}
                    className="object-contain h-14 w-auto"
                  />
                </div>
                <h3 className="font-heading font-bold text-xl text-dark">
                  {cert.title}
                </h3>
                <p className="text-primary font-body text-sm font-medium mt-1">
                  {cert.subtitle}
                </p>
                <p className="text-dark/60 text-sm mt-4 leading-relaxed">
                  {cert.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-gray-light">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <span className="text-primary font-body font-medium text-sm uppercase tracking-[3px]">
            POLÍTICA DE CALIDAD
          </span>
          <h2 className="font-heading font-bold text-4xl md:text-5xl text-dark mt-4">
            NUESTRA POLÍTICA
          </h2>
          <div className="w-[60px] h-[3px] bg-primary mt-6 mx-auto mb-8" />
          <div className="bg-white p-10 border-l-3 border-primary text-left">
            <p className="text-dark/80 leading-relaxed italic">
              [INSERTAR POLÍTICA DE CALIDAD OFICIAL DE METALPREST]
            </p>
            <p className="text-dark/60 text-sm mt-4">
              * La política de calidad oficial de MetalPrest Group está
              disponible en las instalaciones de la empresa o puede ser
              solicitada a través de nuestro formulario de contacto.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 bg-dark">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="font-heading font-bold text-4xl text-white">
            CERTIFICACIONES QUE NOS AVALAN
          </h2>
          <p className="text-gray-mid mt-4 max-w-2xl mx-auto">
            Trabajamos bajo los más estrictos estándares internacionales para
            garantizar la excelencia en cada proyecto.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-12 mt-12">
            <Image
              src="/logos/calidad_bureau_veritas_logo.png"
              alt="Bureau Veritas"
              width={140}
              height={60}
              className="opacity-80 grayscale hover:grayscale-0 transition-all"
            />
            <Image
              src="/logos/calidad_asme_logo.png"
              alt="ASME"
              width={100}
              height={60}
              className="opacity-80 grayscale hover:grayscale-0 transition-all"
            />
            <Image
              src="/logos/calidad_national_board_logo.png"
              alt="National Board"
              width={160}
              height={60}
              className="opacity-80 grayscale hover:grayscale-0 transition-all"
            />
          </div>
        </div>
      </section>
    </>
  );
}
