export const SITE = {
  name: "Five Medical Solutions Group",
  legalName: "Five Medical Solutions Group S.A. De C.V.",
  tagline: "Tu dosis de ingeniería biomédica",
  /** Texto de presentación que se repite en el encabezado de las páginas. */
  description:
    "En Five Medical Solutions Group S.A. De C.V., brindamos al sector salud tanto público como privado el diseño y fabricación, reacondicionamiento, rehabilitación y comercialización de equipo y áreas médicas.",
  commitment:
    "Nuestro compromiso con los clientes es otorgarles productos y servicios eficientes, con personal capacitado, así como las garantías de su uso.",
  // Mientras el sitio viva en un subdominio de pruebas (120efyb.com) no se indexa en buscadores.
  // Al pasar al dominio del cliente: cambiar esta URL por "https://fivemedicalsolutions.com".
  url: "https://fivemedical.120efyb.com",
  email: "atencionalcliente@fivemedicalsolutions.com",
  phones: [
    { label: "(222) 605 59 11", href: "tel:2226055911" },
    { label: "(222) 680 35 31", href: "tel:2226803531" },
  ],
  whatsapp: "522226803531",
  address: "San Andrés Cholula, Puebla.",
  map: "https://goo.gl/maps/ewW5aMtkQ5KVvbui8",
  facebook: "https://www.facebook.com/fivemedicalsolutionss",
  instagram: "https://www.instagram.com/fivemedicalsolutionsgroup",
  privacy:
    "https://fivemedicalsolutions.com/wp-content/uploads/F-PE-AV-Aviso-de-privacidad-integral.pdf",
  cert: "Certificados en ISO 9001:2015 | Certificado No.: Q-SGC9001-716 | Homoclave COFEPRIS-05-006-B: Número de ingreso 2521055006B00014",
  social: "Síguenos en nuestras redes sociales y aprovecha de nuestras promociones",
};

/**
 * Video de fondo del hero de inicio. Dejar en `null` para usar solo la foto.
 * Para activarlo: colocar los archivos en /public/video y ponerlos aquí, p. ej.
 * { mp4: "/video/hero.mp4", webm: "/video/hero.webm" }
 */
export const HERO_VIDEO: { mp4: string; webm?: string } | null = {
  mp4: "/video/hero.mp4",
  webm: "/video/hero.webm",
};

export const wa = (text = "Hola, me gustaría recibir información.") =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

/** ¿Se permite que Google indexe el sitio? Solo en el dominio definitivo. */
export const INDEXABLE = !SITE.url.includes("120efyb.com");

export const NAV = [
  { href: "/", label: "Inicio" },
  { href: "/servicios", label: "Servicios" },
  { href: "/tienda", label: "Catálogo" },
  { href: "/acerca", label: "Acerca" },
  { href: "/contacto", label: "Contacto" },
];

export type IconName = "lamp" | "wrench" | "factory" | "layers" | "wind" | "snowflake";

/** Las seis tarjetas de "Servicios Eficientes" de la página de inicio. */
export const HOME_SERVICES: { title: string; text: string; href: string; icon: IconName }[] = [
  {
    title: "Conversión de Lámpara",
    text: "Se caracteriza por ser más segura que la tradicional ya que es menos contaminante pues no contiene mercurio ni tungsteno. Posee una durabilidad de 15,000 horas.",
    href: "/servicios#conversion-de-lampara",
    icon: "lamp",
  },
  {
    title: "Mantenimientos Preventivo y Correctivo",
    text: "De equipo biomédico en general para un funcionamiento óptimo y un resultado seguro y confiable al paciente.",
    href: "/servicios#mantenimientos",
    icon: "wrench",
  },
  {
    title: "Fabricación",
    text: "Somos fabricantes de Aire de Presión Positiva y Consolas con toma de oxígeno, con procesos certificados ante ISO 9001:2015 y COFEPRIS.",
    href: "/servicios#fabricacion",
    icon: "factory",
  },
  {
    title: "Encapsulado y Piso Conductivo",
    text: "Con curva sanitaria para prevenir la formación de bacterias y gérmenes, para lugares húmedos o derramamiento de fluidos frecuentes. Los componentes del piso conductivo facilitan la conducción de cargas electrostáticas y minimizan posibles arcos eléctricos.",
    href: "/servicios#encapsulado",
    icon: "layers",
  },
  {
    title: "Red de Gases Medicinales",
    text: "Son sustancias de características y compuestos específicos empleados en centros de salud.",
    href: "/servicios#gases-medicinales",
    icon: "wind",
  },
  {
    title: "Minisplit",
    text: "Servicio de instalación de minisplit (aire acondicionado) como control del aire ambiente interior de áreas hospitalarias.",
    href: "/servicios#minisplit",
    icon: "snowflake",
  },
];

export type Service = {
  slug: string;
  title: string;
  /** Frase breve (del texto original) para las tarjetas de resumen. */
  short: string;
  bullets?: string[];
  text: string;
  /** Aviso destacado (parte del texto original). */
  callout?: string;
  /** Cifras destacadas tomadas del texto original. */
  tiles?: { v: string; l: string }[];
  /** Etiquetas con datos del texto original. */
  chips?: string[];
  images: string[];
  icon: IconName;
};

/** Las secciones detalladas de la página de Servicios (en el orden del inicio). */
export const SERVICES: Service[] = [
  {
    slug: "conversion-de-lampara",
    title: "Conversión de Lámpara",
    icon: "lamp",
    short:
      "Se caracteriza por ser más segura que la tradicional ya que es menos contaminante pues no contiene mercurio ni tungsteno. Posee una durabilidad de 15,000 horas.",
    bullets: [
      "Conversión de lámpara de luz de halógeno a luz led.",
      "Luz blanca y fría.",
      "No genera sombra.",
    ],
    tiles: [
      { v: "80%", l: "menos emisiones de CO2" },
      { v: "15,000 h", l: "de uso (de 5 a 7 años, con 8 horas diarias de encendido)" },
      { v: "75%", l: "de ahorro de consumo energético, por lo menos" },
    ],
    text: "El servicio de conversión de lámpara que Five Medical Solutions Group ofrece al consumidor se caracteriza por ser más segura que la tradicional ya que es menos contaminante pues no contiene mercurio ni tungsteno. Reduce las emisiones CO2 en un 80%. Posee una durabilidad de 15,000 horas de uso (de 5 a 7 años considerando un tiempo aproximado de encendido de 8 horas diarias). Brinda un ahorro de consumo energético de por lo menos un 75%. Este tipo de luz no genera sombra ni calor, es decir, es una luz completamente blanca y fría, lo cual brinda un estado confortable en salas de quirófano.",
    images: [
      "/img/s/lampara-1.webp",
      "/img/s/lampara-2.webp",
      "/img/s/lampara-3.webp",
      "/img/s/lampara-4.webp",
    ],
  },
  {
    slug: "mantenimientos",
    title: "Mantenimientos Preventivo y Correctivo",
    icon: "wrench",
    short:
      "De equipo biomédico en general para un funcionamiento óptimo y un resultado seguro y confiable al paciente.",
    chips: ["Mantenimiento preventivo", "Mantenimiento correctivo", "Equipo biomédico en general"],
    text: "Five Medical Solutions Group, ofrece el servicio de mantenimiento preventivo y correctivo de equipo biomédico en general con el fin de que presenten un funcionamiento óptimo y que a su vez arrojen un resultado seguro y confiable al paciente.",
    callout:
      "El no llevar un control de mantenimientos sobre todo preventivo en los equipos médicos puede generar problemas en diagnóstico del paciente dando como resultado muestras poco eficientes y verídicas o hasta ocasionar el daño irreparable en los equipos.",
    images: [
      "/img/s/mantenimiento-1.webp",
      "/img/s/mantenimiento-2.webp",
      "/img/s/mantenimiento-3.webp",
      "/img/s/mantenimiento-4.webp",
    ],
  },
  {
    slug: "fabricacion",
    title: "Fabricación",
    icon: "factory",
    short:
      "Somos fabricantes de Aire de Presión Positiva y Consolas con toma de oxígeno, con procesos certificados ante ISO 9001:2015 y COFEPRIS.",
    tiles: [
      { v: "70 m3", l: "de espacio: quirófanos de hasta" },
      { v: "20–25", l: "recambios de aire, de acuerdo a la norma NOM-016 SSA3-2012" },
    ],
    text: "Somos fabricantes de Aire de Presión Positiva y Consolas con toma de oxígeno, con procesos certificados ante ISO 9001:2015 y COFEPRIS.",
    images: [],
  },
  {
    slug: "encapsulado",
    title: "Encapsulado",
    icon: "layers",
    short:
      "Con curva sanitaria para prevenir la formación de bacterias y gérmenes, para lugares húmedos o derramamiento de fluidos frecuentes.",
    chips: [
      "Curva sanitaria",
      "Previene bacterias y gérmenes",
      "Impermeable",
      "Menor uso de agua y productos químicos de limpieza",
    ],
    text: "Los pisos y muros de vinilo para el sector salud ayudan a prevenir la formación de bacterias y gérmenes por su impermeabilidad, haciéndolos ideales para lugares húmedos o donde el derramamiento de fluidos ocurre con frecuencia. No solo son resistentes, también son lo suficientemente duraderos como para tener imprevistos. Este tipo de pisos permiten diferentes grados de protección, prolonga la durabilidad y optimiza los recursos ya que ofrecen una vida útil más prolongada y un menor uso de agua y productos químicos para limpieza y mantenimiento.",
    images: ["/img/s/encapsulado-2.webp", "/img/s/piso-2.webp"],
  },
  {
    slug: "piso-conductivo",
    title: "Piso Conductivo",
    icon: "layers",
    short:
      "Los componentes del piso conductivo facilitan la conducción de cargas electrostáticas y minimizan posibles arcos eléctricos.",
    chips: [
      "Conduce cargas electrostáticas",
      "Minimiza arcos eléctricos",
      "Previene gérmenes y bacterias",
      "Facilita la asepsia",
    ],
    text: "Los pisos de vinilo conductivo para hospitales se vuelve un gran aliado, ya que sus componentes facilitan la conducción de cargas electrostáticas y minimizan posibles arcos eléctricos que puedan iniciar explosiones, producir mal funcionamiento del equipo electromédico, crear molestias en usuarios y personal médico, brindando así protección a los pacientes en cualquier tipo de intervención. Se utilizan en el sector clínico gracias a que sus componentes no solo atraen las cargas eléctricas para enrutarlas lejos de personas o equipos electrónicos sensibles, sino que también previenen la formación de gérmenes y bacterias, ya que facilitan la asepsia hasta en las áreas más delicadas.",
    images: ["/img/s/piso.webp"],
  },
  {
    slug: "gases-medicinales",
    title: "Red de Gases Medicinales",
    icon: "wind",
    short: "Son sustancias de características y compuestos específicos empleados en centros de salud.",
    chips: [
      "Aire comprimido",
      "Oxígeno medicinal",
      "Nitrógeno",
      "Nitrógeno de alta pureza",
      "Dióxido de carbono",
      "Vacío y extracción de gases",
    ],
    text: "Los gases medicinales son esas sustancias de características y compuestos específicos empleados en centros de salud para el consumo humano. Dentro de los elementos que ofrecemos se encuentran el aire comprimido, oxígeno medicinal, nitrógeno, nitrógeno de alta pureza, dióxido de carbono y el mecanismo de vacío y de extracción de gases para aire comprimido. Sus beneficios varían según los químicos que los complementan. Son tomados en algunos casos como medicina o apoyo para tratamientos especializados para pacientes que presentan alteraciones respiratorias.",
    images: [
      "/img/s/piso-4.webp",
      "/img/s/piso-3.webp",
      "/img/s/piso-5.webp",
      "/img/s/piso-6.webp",
      "/img/s/encapsulado-1.webp",
      "/img/s/encapsulado-3.webp",
    ],
  },
  {
    slug: "minisplit",
    title: "Minisplit",
    icon: "snowflake",
    short:
      "Servicio de instalación de minisplit (aire acondicionado) como control del aire ambiente interior de áreas hospitalarias.",
    chips: [
      "Whirlpool",
      "York",
      "Prime",
      "Reduce microorganismos, polvo y olores",
      "Temperatura y humedad relativa estables",
    ],
    text: "Five Medical Solutions Group, ofrece el servicio de instalación de minisplit (aire acondicionado) como control del aire ambiente interior de áreas hospitalarias, es decir, reduce microorganismos, polvo, olores en áreas comunes, manteniendo estable la temperatura y humedad relativa. Marcas: Whirlpool, York, Prime, entre otros.",
    images: ["/img/s/minisplit.webp"],
  },
];

export const DOCS = [
  { label: "Certificado ISO", href: "https://fivemedicalsolutions.com/wp-content/uploads/2026/07/Certificado-ISO-9001-2015-FMSG.pdf" },
  { label: "Aviso de funcionamiento COFEPRIS", href: "https://fivemedicalsolutions.com/wp-content/uploads/2025/04/COFEPRIS-SITIO-WEB.jpg" },
  { label: "Constancia NOM-016", href: "https://fivemedicalsolutions.com/wp-content/uploads/2024/02/Constancia-Five-Nom016.pdf" },
  { label: "Constancia socios COPARMEX", href: "https://fivemedicalsolutions.com/wp-content/uploads/2026/07/CARTA-DE-ACREDITACION-Five-Soluctions-Group-SA-DE-CV.pdf" },
  { label: "Socio Clúster Ingeniería Biomédica Jalisco", href: "https://fivemedicalsolutions.com/wp-content/uploads/2024/10/2210-371-1_page-0001.jpg" },
  { label: "Derecho de autor: Sistema de Presión Positiva", href: "https://fivemedicalsolutions.com/wp-content/uploads/2024/10/derechos-de-autor_page-0002.jpg" },
  { label: "Convenios con universidades", href: "https://fivemedicalsolutions.com/wp-content/uploads/2026/01/Convenios-universidades.pdf" },
];
