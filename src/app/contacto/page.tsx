import type { Metadata } from "next";
import Button from "@/components/ui/Button";
import { PHONE_NUMBERS, ADDRESS, SCHEDULE, getWhatsAppUrl } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Contacto | MetalPrest Group",
  description:
    "Contáctanos para solicitar información sobre nuestros servicios de ingeniería metalmecánica. Estamos en Cartagena, Zona Franca y Barrancabermeja.",
};

export default function ContactoPage() {
  return (
    <>
      <section className="relative pt-32 pb-20 bg-dark">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30"
          style={{
            backgroundImage: "url('/images/contacto_oficina_cartagena.jpg')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark/90 to-dark" />
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <nav className="text-gray-mid text-sm mb-6 font-body">
            <a href="/" className="hover:text-primary transition-colors">
              Inicio
            </a>
            <span className="mx-2">&gt;</span>
            <span className="text-white">Contacto</span>
          </nav>
          <h1 className="font-heading font-bold text-5xl md:text-6xl lg:text-7xl text-white">
            CONTÁCTANOS
          </h1>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <span className="text-primary font-body font-medium text-sm uppercase tracking-[3px]">
                ENVÍANOS UN MENSAJE
              </span>
              <div className="w-[60px] h-[3px] bg-primary mt-4 mb-8" />
              <form className="space-y-6">
                <div>
                  <label
                    htmlFor="nombre"
                    className="block text-sm font-medium text-dark mb-1"
                  >
                    Nombre completo *
                  </label>
                  <input
                    type="text"
                    id="nombre"
                    required
                    className="w-full px-4 py-3 bg-gray-light border-0 text-dark text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label
                    htmlFor="empresa"
                    className="block text-sm font-medium text-dark mb-1"
                  >
                    Empresa
                  </label>
                  <input
                    type="text"
                    id="empresa"
                    className="w-full px-4 py-3 bg-gray-light border-0 text-dark text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-dark mb-1"
                    >
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      className="w-full px-4 py-3 bg-gray-light border-0 text-dark text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="telefono"
                      className="block text-sm font-medium text-dark mb-1"
                    >
                      Teléfono / WhatsApp
                    </label>
                    <input
                      type="tel"
                      id="telefono"
                      className="w-full px-4 py-3 bg-gray-light border-0 text-dark text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="servicio"
                    className="block text-sm font-medium text-dark mb-1"
                  >
                    Servicio de interés
                  </label>
                  <select
                    id="servicio"
                    className="w-full px-4 py-3 bg-gray-light border-0 text-dark text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="">Seleccionar...</option>
                    <option value="metalmecanica">Línea Metalmecánica</option>
                    <option value="mecanizados">Mecanizados en Sitio</option>
                    <option value="intercambiadores">
                      Intercambiadores de Calor
                    </option>
                    <option value="relacionados">
                      Servicios Relacionados
                    </option>
                    <option value="otro">Otro</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="mensaje"
                    className="block text-sm font-medium text-dark mb-1"
                  >
                    Mensaje *
                  </label>
                  <textarea
                    id="mensaje"
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-gray-light border-0 text-dark text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                  />
                </div>
                <Button type="submit" variant="primary">
                  ENVIAR MENSAJE →
                </Button>
              </form>
            </div>

            <div>
              <span className="text-primary font-body font-medium text-sm uppercase tracking-[3px]">
                OFICINA CARTAGENA
              </span>
              <div className="w-[60px] h-[3px] bg-primary mt-4 mb-8" />
              <div className="space-y-6">
                <div>
                  <h3 className="font-heading font-bold text-lg text-dark mb-1">
                    Dirección
                  </h3>
                  <p className="text-dark/70">
                    {ADDRESS.street}
                    <br />
                    {ADDRESS.neighborhood}, {ADDRESS.city}
                  </p>
                </div>
                <div>
                  <h3 className="font-heading font-bold text-lg text-dark mb-1">
                    Teléfonos
                  </h3>
                  <p className="text-dark/70">
                    {PHONE_NUMBERS.main} &middot; {PHONE_NUMBERS.alt1} &middot;{" "}
                    {PHONE_NUMBERS.alt2}
                  </p>
                </div>
                <div>
                  <h3 className="font-heading font-bold text-lg text-dark mb-1">
                    Celular
                  </h3>
                  <p className="text-dark/70">{PHONE_NUMBERS.mobile}</p>
                </div>
                <div>
                  <h3 className="font-heading font-bold text-lg text-dark mb-1">
                    WhatsApp
                  </h3>
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
                  >
                    {PHONE_NUMBERS.whatsapp}
                  </a>
                </div>
                <div>
                  <h3 className="font-heading font-bold text-lg text-dark mb-1">
                    Horarios de Atención
                  </h3>
                  <p className="text-dark/70">
                    Lunes a Viernes: {SCHEDULE.weekdays}
                    <br />
                    Sábados: {SCHEDULE.saturday}
                  </p>
                </div>
              </div>
              <div className="mt-8">
                <Button
                  href={getWhatsAppUrl()}
                  variant="whatsapp"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="white"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  CHATEAR POR WHATSAPP →
                </Button>
                <p className="text-gray-mid text-sm mt-2">
                  Respuesta inmediata
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-light">
        <div className="w-full h-[400px]">
          <iframe
            src="https://maps.google.com/maps?q=Bosque+Transv.+54+N%C2%B028-100+Cartagena+Colombia&output=embed"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Ubicación MetalPrest Cartagena"
          />
        </div>
      </section>
    </>
  );
}
