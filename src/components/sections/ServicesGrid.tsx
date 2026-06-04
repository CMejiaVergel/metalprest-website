import Link from "next/link";
import SectionHeader from "@/components/ui/SectionHeader";

const services = [
  {
    icon: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
      </svg>
    ),
    title: "LÍNEA METALMECÁNICA",
    desc: "Fabricación de componentes de alta precisión con tecnología CNC y convencional.",
    image: "/images/servicio_metalmecanica_cnc.png",
    href: "/servicios/linea-metalmecanica",
  },
  {
    icon: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
    title: "MECANIZADOS EN SITIO",
    desc: "Soluciones ágiles directamente en tus instalaciones, sin complicaciones logísticas.",
    image: "/images/servicio_mecanizado_sitio_campo.png",
    href: "/servicios/mecanizados-en-sitio",
  },
  {
    icon: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 14.76v.26c0 1.1.4 2.16 1.12 3.02a4.5 4.5 0 0 0 6.76.48M14 2v4M2 14h4M2 2l20 20M8.93 8.93A4.5 4.5 0 0 0 2 16.5v.76M2 18v2c0 .55.45 1 1 1h18" />
      </svg>
    ),
    title: "INTERCAMBIADORES DE CALOR",
    desc: "Ingeniería, fabricación, mantenimiento e instalación para la industria en general.",
    image: "/images/servicio_intercambiador_fabricacion.png",
    href: "/servicios/linea-intercambiadores-de-calor",
  },
  {
    icon: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    title: "SERVICIOS RELACIONADOS",
    desc: "Balanceo dinámico, alineación láser, termografía, pruebas hidrostáticas y más.",
    image: "/images/servicio_bombas_valvulas.png",
    href: "/servicios/servicios-relacionados-con-el-sector",
  },
];

export default function ServicesGrid() {
  return (
    <section className="bg-dark py-24">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          eyebrow="NUESTROS SERVICIOS"
          title="LÍNEAS DE NEGOCIO"
          subtitle="Soluciones integrales para la industria"
          light
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              className="group relative h-[320px] overflow-hidden"
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url(${s.image})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/50 to-dark/30 group-hover:from-dark/95 group-hover:via-dark/70 transition-all duration-500" />
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <div className="text-primary mb-3 transition-transform duration-300 group-hover:scale-110 origin-left">
                  {s.icon}
                </div>
                <h3 className="font-heading font-bold text-2xl text-white mb-2">
                  {s.title}
                </h3>
                <p className="text-gray-mid text-sm mb-4 max-w-md">
                  {s.desc}
                </p>
                <span className="text-primary font-heading font-semibold text-sm uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-2">
                  VER MÁS →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
