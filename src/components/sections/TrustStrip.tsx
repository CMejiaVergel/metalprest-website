"use client";

import StatCounter from "@/components/ui/StatCounter";

export default function TrustStrip() {
  return (
    <section className="bg-dark-alt border-t-3 border-b-3 border-primary">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-primary/20">
          <StatCounter
            value={40}
            suffix="+"
            label="AÑOS"
            sublabel="Experiencia"
          />
          <div className="text-center py-8 px-4">
            <div className="text-2xl md:text-3xl font-heading font-bold text-primary">
              ISO
            </div>
            <div className="text-white font-heading font-semibold text-lg mt-2 uppercase tracking-wider">
              CERTIFICADO
            </div>
            <div className="text-gray-mid text-sm mt-1">
              9001 · 14001 · 45001
            </div>
          </div>
          <div className="text-center py-8 px-4">
            <div className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-primary">
              3
            </div>
            <div className="text-white font-heading font-semibold text-lg mt-2 uppercase tracking-wider">
              SEDES
            </div>
            <div className="text-gray-mid text-sm mt-1">
              CTA · ZF · Bcmja
            </div>
          </div>
          <StatCounter
            value={1000}
            suffix="+"
            label="PROYECTOS"
            sublabel="Ejecutados"
          />
        </div>
      </div>
    </section>
  );
}
