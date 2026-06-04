"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Button from "@/components/ui/Button";

const slides = [
  {
    image: "/images/hero_portada_principal.png",
    eyebrow: "40 AÑOS DE CONFIABILIDAD INDUSTRIAL",
    h1: "SOLUCIONES DE INGENIERÍA METALMECÁNICA",
    body: "Fabricación de componentes de alta precisión, mecanizados CNC y soluciones especializadas para la industria en Cartagena, Zona Franca y Barrancabermeja.",
    cta1: { text: "VER SERVICIOS →", href: "/servicios" },
    cta2: { text: "CONTACTAR", href: "/contacto" },
  },
  {
    image: "/images/hero_portada_secundaria.jpg",
    eyebrow: "PRECISIÓN EN CADA DETALLE",
    h1: "MECANIZADOS CNC Y CONVENCIONAL DE ALTA PRECISIÓN",
    body: "Tecnología de vanguardia al servicio de la industria. Fabricamos y reparamos piezas metalmecánicas bajo estrictos estándares de calidad ISO.",
    cta1: { text: "CONOCER LÍNEA CNC →", href: "/servicios/linea-metalmecanica" },
    cta2: { text: "CERTIFICACIONES", href: "/calidad" },
  },
  {
    image: "/images/hero_portada_campo.jpg",
    eyebrow: "MECANIZADOS EN SITIO",
    h1: "LLEVAMOS LA PRECISIÓN DIRECTAMENTE A TUS INSTALACIONES",
    body: "Eliminamos las complicaciones logísticas. Nuestro equipo y maquinaria portátil llegan hasta donde se necesita la solución.",
    cta1: { text: "SABER MÁS →", href: "/servicios/mecanizados-en-sitio" },
    cta2: {
      text: "CONTACTAR",
      href: "https://api.whatsapp.com/send/?phone=573002392523",
    },
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-[100svh] min-h-[600px] overflow-hidden">
      {slides.map((slide, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            i === current ? "opacity-100" : "opacity-0"
          }`}
        >
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${slide.image})` }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-dark/85 via-dark/70 to-dark/50" />
          </div>
        </div>
      ))}

      <div className="relative z-10 h-full flex flex-col justify-center max-w-7xl mx-auto px-6">
        <div className="isotipo-bg max-w-3xl">
          {slides.map((slide, i) => (
            <div
              key={i}
              className={`transition-all duration-700 ${
                i === current
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8 absolute"
              }`}
            >
              <div className="w-[60px] h-[3px] bg-primary mb-6" />
              <span className="text-primary font-body font-medium text-sm uppercase tracking-[3px]">
                {slide.eyebrow}
              </span>
              <h1 className="font-heading font-bold text-5xl md:text-6xl lg:text-7xl text-white mt-4 leading-tight">
                {slide.h1}
              </h1>
              <p className="text-gray-mid text-lg md:text-xl mt-6 max-w-2xl leading-relaxed">
                {slide.body}
              </p>
              <div className="flex flex-wrap gap-4 mt-10">
                <Button href={slide.cta1.href} variant="primary">
                  {slide.cta1.text}
                </Button>
                <Button href={slide.cta2.href} variant="secondary">
                  {slide.cta2.text}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex gap-3">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
              i === current ? "bg-primary w-8" : "bg-white/40"
            }`}
            aria-label={`Ir al slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
