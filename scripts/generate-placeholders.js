const fs = require("fs");
const path = require("path");

const images = [
  "hero_portada_principal.jpg",
  "hero_portada_secundaria.jpg",
  "hero_portada_campo.jpg",
  "nosotros_equipo_cartagena.jpg",
  "nosotros_planta_exterior.jpg",
  "nosotros_historia_40anos.jpg",
  "servicio_metalmecanica_cnc.jpg",
  "servicio_metalmecanica_pieza.jpg",
  "servicio_metalmecanica_convencional.jpg",
  "servicio_mecanizado_sitio_campo.jpg",
  "servicio_mecanizado_sitio_equipo.jpg",
  "servicio_intercambiador_fabricacion.jpg",
  "servicio_intercambiador_instalacion.jpg",
  "servicio_bombas_valvulas.jpg",
  "servicio_balanceo_dinamico.jpg",
  "servicio_alineacion_laser.jpg",
  "servicio_tapones_fugas.jpg",
  "servicio_termografia.jpg",
  "calidad_iso_certificados.jpg",
  "contacto_oficina_cartagena.jpg",
  "og_image_metalprest.jpg",
  "instagram_feed_01.jpg",
  "instagram_feed_02.jpg",
  "instagram_feed_03.jpg",
  "instagram_feed_04.jpg",
  "instagram_feed_05.jpg",
  "instagram_feed_06.jpg",
  "metalmecanica_galeria_01.jpg",
  "metalmecanica_galeria_02.jpg",
  "metalmecanica_galeria_03.jpg",
  "metalmecanica_galeria_04.jpg",
  "mecanizado_sitio_galeria_01.jpg",
  "mecanizado_sitio_galeria_02.jpg",
  "mecanizado_sitio_galeria_03.jpg",
  "mecanizado_sitio_galeria_04.jpg",
  "mecanizado_sitio_galeria_05.jpg",
  "intercambiador_galeria_01.jpg",
  "intercambiador_galeria_02.jpg",
  "intercambiador_galeria_03.jpg",
  "intercambiador_galeria_04.jpg",
  "servicio_relacionado_galeria_01.jpg",
  "servicio_relacionado_galeria_02.jpg",
];

const dir = "/var/www/metal-prest/public/images";

images.forEach((name) => {
  const label = name
    .replace(/\.[^.]+$/, "")
    .replace(/_/g, " ")
    .toUpperCase();
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">' +
    '<rect width="800" height="600" fill="#2D3142"/>' +
    '<text x="400" y="280" text-anchor="middle" fill="#C8D400" font-family="sans-serif" font-size="24" font-weight="bold">' +
    label +
    "</text>" +
    '<text x="400" y="320" text-anchor="middle" fill="#8B8FA8" font-family="sans-serif" font-size="14">' +
    "Placeholder - Reemplazar con imagen real" +
    "</text>" +
    "</svg>";
  const svgName = name.replace(".jpg", ".svg");
  fs.writeFileSync(path.join(dir, svgName), svg);
  console.log("Created: " + svgName);
});

console.log("Done! Generated " + images.length + " placeholder SVGs");
