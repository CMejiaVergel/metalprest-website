import Image from "next/image";
import SectionHeader from "@/components/ui/SectionHeader";

const certifications = [
  {
    logo: "/logos/calidad_bureau_veritas_logo.png",
    title: "ISO 9001:2015",
    desc: "Sistema de Gestión de Calidad. Garantía de procesos productivos bajo estándares internacionales de excelencia.",
  },
  {
    logo: "/logos/calidad_bureau_veritas_logo.png",
    title: "ISO 14001:2015",
    desc: "Sistema de Gestión Ambiental. Compromiso con la protección del medio ambiente y la sostenibilidad.",
  },
  {
    logo: "/logos/calidad_bureau_veritas_logo.png",
    title: "ISO 45001:2018",
    desc: "Sistema de Gestión de Seguridad y Salud en el Trabajo. Seguridad de nuestros colaboradores, siempre.",
  },
  {
    logo: "/logos/calidad_national_board_logo.png",
    title: "National Board",
    desc: "Inspectores de calderas y recipientes a presión. Certificación de la máxima autoridad en equipos a presión en Norteamérica.",
  },
  {
    logo: "/logos/calidad_asme_logo.png",
    title: "ASME",
    desc: "American Society of Mechanical Engineers. Setting the Standard en ingeniería mecánica mundial.",
  },
];

export default function QualityBanner() {
  return (
    <section className="bg-primary py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-10">
          <span className="text-dark font-body font-medium text-sm uppercase tracking-[3px]">
            CERTIFICADOS INTERNACIONALMENTE
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-8 items-start">
          {certifications.map((cert) => (
            <div key={cert.title} className="text-center">
              <div className="bg-white p-4 rounded-none h-20 flex items-center justify-center mb-4">
                <Image
                  src={cert.logo}
                  alt={cert.title}
                  width={120}
                  height={50}
                  className="object-contain h-12 w-auto"
                />
              </div>
              <h4 className="text-dark font-heading font-bold text-sm uppercase">
                {cert.title}
              </h4>
              <p className="text-dark/70 text-xs mt-1 leading-relaxed">
                {cert.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
