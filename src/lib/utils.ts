export const WA_NUMBER = "573002392523";

export const WA_MESSAGE_BASE = "Hola%2C+me+gustar%C3%ADa+solicitar+informaci%C3%B3n+sobre+los+servicios+de+MetalPrest.";

export function getWhatsAppUrl(message?: string) {
  const msg = message ? encodeURIComponent(message) : WA_MESSAGE_BASE;
  return `https://api.whatsapp.com/send/?phone=${WA_NUMBER}&text=${msg}`;
}

export const PHONE_NUMBERS = {
  main: "6673777",
  alt1: "6677046",
  alt2: "6673775",
  mobile: "312-659-4440",
  whatsapp: "+57 300 239 2523",
};

export const ADDRESS = {
  street: "Bosque Transv. 54 N°28-100",
  neighborhood: "Sector Ceballos",
  city: "Cartagena",
  country: "Colombia",
};

export const SCHEDULE = {
  weekdays: "8:00 am – 5:00 pm",
  saturday: "8:00 am – 4:30 pm",
};

export const SERVICE_LINKS = [
  { name: "Línea Metalmecánica", href: "/servicios/linea-metalmecanica" },
  { name: "Mecanizados en Sitio", href: "/servicios/mecanizados-en-sitio" },
  { name: "Intercambiadores de Calor", href: "/servicios/linea-intercambiadores-de-calor" },
  { name: "Servicios Relacionados", href: "/servicios/servicios-relacionados-con-el-sector" },
  { name: "Taponamiento de Fugas", href: "/servicios/servicios-relacionados-con-el-sector#fugas" },
] as const;

export interface NavLink {
  name: string;
  href: string;
  hasDropdown?: boolean;
}

export const NAV_LINKS: NavLink[] = [
  { name: "INICIO", href: "/" },
  { name: "SERVICIOS", href: "/servicios", hasDropdown: true },
  { name: "NOSOTROS", href: "/nosotros" },
  { name: "CALIDAD", href: "/calidad" },
  { name: "CONTACTO", href: "/contacto" },
];
