"use client";

import { useState, useEffect } from "react";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem("cookies-accepted");
    if (!accepted) {
      setVisible(true);
    }
  }, []);

  const accept = () => {
    localStorage.setItem("cookies-accepted", "true");
    setVisible(false);
  };

  const reject = () => {
    localStorage.setItem("cookies-accepted", "false");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-dark text-white p-4 shadow-lg">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-gray-mid">
          Este sitio utiliza cookies para mejorar tu experiencia. Al continuar
          navegando, aceptas nuestra política de privacidad.
        </p>
        <div className="flex gap-3 shrink-0">
          <button
            onClick={reject}
            className="px-4 py-2 text-sm border border-gray-mid text-gray-mid hover:text-white hover:border-white transition-colors"
          >
            RECHAZAR
          </button>
          <button
            onClick={accept}
            className="px-4 py-2 text-sm bg-primary text-dark font-semibold hover:bg-primary-dark transition-colors"
          >
            ACEPTAR
          </button>
        </div>
      </div>
    </div>
  );
}
