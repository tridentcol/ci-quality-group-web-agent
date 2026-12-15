/**
 * Contenido de las 4 líneas de negocio. Fuente única para la portada (tarjetas)
 * y para cada subpágina de detalle (/manufactura, /valorizacion, /servicios-ambientales,
 * /servicios-industriales). Editar aquí el texto; la media real se coloca en
 * /public/images o /public/videos y se referencia en `media`.
 */
export interface Linea {
  slug: string;
  num: string;
  tag: string;
  title: string;
  /** Frase corta para la tarjeta y el hero de la subpágina. */
  tagline: string;
  /** Resumen breve para la tarjeta de la portada. */
  summary: string;
  /** Párrafos de la introducción en la subpágina. */
  intro: string[];
  /** Puntos destacados / capacidades. */
  /** Capacidades. `image` (opcional): foto real que ilustra esa capacidad. */
  highlights: { title: string; body: string; image?: string }[];
  chips: string[];
  /** Media del hero de la subpágina. */
  media: {
    /** Etiqueta del placeholder si no hay media real. */
    label: string;
    image?: string; // p.ej. '/images/manufactura-hero.jpg'
    video?: string; // p.ej. '/videos/manufactura.mp4'
    poster?: string;
  };
  /** Fotos de la galería de la subpágina de detalle. */
  gallery?: string[];
}

export const lineas: Linea[] = [
  {
    slug: 'servicios-ambientales',
    num: '01',
    tag: 'Ambiental',
    title: 'Servicios ambientales',
    tagline: 'Residuos, aguas residuales, gestión ambiental y RAEE, con gestión autorizada y responsable.',
    summary:
      'Recolección y disposición final de residuos ordinarios, RESPEL y RCD, aguas residuales, gestión ambiental y RAEE, con gestión autorizada.',
    intro: [
      'Gestionamos el ciclo completo de residuos: recolección, transporte y disposición final de residuos ordinarios, peligrosos (RESPEL) y de construcción y demolición (RCD), además de aguas residuales domésticas y no domésticas y limpieza de trampas y lodos.',
      'También acompañamos la gestión ambiental de nuestros clientes: diagnóstico y planificación, seguimiento de indicadores, consultoría para permisos y licencias ambientales, fumigación y control de plagas, y recolección de RAEE de paneles solares — con trazabilidad total y compromiso ambiental verificable.',
    ],
    highlights: [
      { title: 'Recolección y transporte de residuos', image: '/images/ambiental-4.jpg', body: 'Residuos ordinarios, peligrosos y químicos (RESPEL) y de construcción y demolición (RCD) hasta su destino final.' },
      { title: 'Aguas residuales', image: '/images/ambiental-5.jpg', body: 'Recolección de aguas residuales domésticas y no domésticas.' },
      { title: 'Trampas y lodos', image: '/images/servicios/trampas-y-lodos.jpg', body: 'Limpieza y desinfección de separadores de grasas, fosas sépticas, tanques de almacenamiento y plantas de tratamiento.' },
      { title: 'Gestión ambiental y permisos', image: '/images/nosotros-hero.jpg', body: 'Diagnóstico, planificación, seguimiento de indicadores y consultoría para el trámite de permisos y licencias ambientales.' },
      { title: 'Aceite de cocina usado (ACU)', image: '/images/servicios/aceite-cocina-usado.jpg', body: 'Recolección y transporte de ACU. Estamos inscritos como gestor ante el EPA Cartagena desde septiembre de 2024.' },
      { title: 'RAEE — paneles solares', image: '/images/servicios/raee-paneles-solares.jpg', body: 'Desmontaje, transporte seguro y disposición de paneles solares mediante gestores autorizados.' },
      { title: 'Fumigación y control de plagas', image: '/images/servicios/fumigacion.jpg', body: 'Inspección y estrategias de control de plagas en instalaciones, con métodos seguros y efectivos.' },
    ],
    chips: ['Ordinarios', 'RESPEL', 'RCD', 'Aguas residuales', 'ACU', 'RAEE'],
    media: { label: 'foto / video de gestión ambiental', image: '/images/ambiental-hero.jpg' },
    gallery: [
      '/images/ambiental-1.jpg',
      '/images/ambiental-2.jpg',
      '/images/ambiental-3.jpg',
      '/images/ambiental-4.jpg',
      '/images/ambiental-5.jpg',
      '/images/servicios/carrotanque-succionando.jpg',
      '/images/servicios/paneles-danados-en-sitio.jpg',
    ],
  },
  {
    slug: 'manufactura',
    num: '02',
    tag: 'Manufactura',
    title: 'Lámina, tuberías y cubiertas metálicas',
    tagline: 'Acero PPGL galvalume conformado en frío, compra/venta de tuberías y fabricación de cubiertas metálicas.',
    summary:
      'Producción de lámina en acero PPGL galvalume, compra y venta de tuberías, y fabricación, instalación y desinstalación de cubiertas metálicas a la medida.',
    intro: [
      'Fabricamos lámina arquitectónica trapezoidal en acero PPGL galvalume, conformada en frío directamente desde bobina. Un producto pensado para cubiertas y fachadas que exigen durabilidad, buen acabado y desempeño estructural.',
      'Además, compramos y vendemos tuberías de distintos calibres para todo tipo de proyecto, y fabricamos, instalamos y desinstalamos cubiertas metálicas a la medida para proyectos industriales, comerciales y residenciales.',
    ],
    highlights: [
      { title: 'Acero PPGL galvalume', image: '/images/manufactura-1.jpg', body: 'Recubrimiento de alta resistencia a la corrosión, ideal para ambientes industriales y costeros.' },
      { title: 'Conformado en frío', image: '/images/manufactura-hero.jpg', body: 'Perfilado desde bobina que preserva las propiedades del acero y garantiza geometría precisa.' },
      { title: 'Cubierta y fachada', image: '/images/manufactura-3.jpg', body: 'Perfil trapezoidal versátil para techos y envolventes arquitectónicas de alto desempeño.' },
      { title: 'Tuberías', image: '/images/servicios/tuberias.jpg', body: 'Compra y venta de tuberías de diferentes calibres para todo tipo y tamaño de proyecto.' },
      { title: 'Instalación y desinstalación', image: '/images/servicios/instalacion-desinstalacion.jpg', body: 'Fabricación, instalación y desinstalación de cubiertas metálicas a la medida del proyecto.' },
      { title: 'Estándar y trazabilidad', image: '/images/manufactura-2.jpg', body: 'Producción controlada con trazabilidad del material de principio a fin.' },
    ],
    chips: ['Acero PPGL', 'Galvalume', 'Tuberías', 'Cubiertas metálicas'],
    media: { label: 'foto / video de producción de lámina', image: '/images/manufactura-hero.jpg' },
    gallery: [
      '/images/manufactura-1.jpg',
      '/images/manufactura-2.jpg',
      '/images/manufactura-3.jpg',
      '/images/valorizacion-2.jpg',
      '/images/valorizacion-3.jpg',
      '/images/servicios/patio-material-metalico.jpg',
    ],
  },
  {
    slug: 'valorizacion',
    num: '03',
    tag: 'Valorización',
    title: 'Valorización y chatarra',
    tagline: 'Aprovechamiento de residuos industriales y comercialización moderna de chatarra.',
    summary:
      'Aprovechamiento de residuos industriales y comercialización moderna de chatarra, devolviendo el material al ciclo productivo.',
    intro: [
      'Recuperamos el valor de los residuos industriales y de la chatarra, devolviendo el material al ciclo productivo en lugar de enviarlo a disposición. Es economía circular aplicada: lo que otros descartan vuelve a ser materia prima.',
      'Recolectamos el material ferroso y no ferroso directamente en la ubicación del cliente, con precios competitivos, y lo enviamos a siderúrgicas nacionales autorizadas, entregando certificado de disposición final.',
    ],
    highlights: [
      { title: 'Aprovechamiento', image: '/images/valorizacion-hero.jpg', body: 'Clasificación y recuperación de materiales para su reincorporación al ciclo productivo.' },
      { title: 'Chatarra', image: '/images/ambiental-3.jpg', body: 'Compra de chatarra ferrosa y no ferrosa con precios competitivos.' },
      { title: 'Recolección en sitio', image: '/images/ambiental-1.jpg', body: 'Recogemos el material directamente en la ubicación del cliente.' },
      { title: 'Certificado de disposición final', image: '/images/servicios/certificado-disposicion-final.jpg', body: 'Envío a siderúrgicas nacionales autorizadas con certificado de disposición final.' },
      { title: 'Trazabilidad', image: '/images/servicios/trazabilidad.jpg', body: 'Registro y seguimiento del material para una gestión transparente y verificable.' },
    ],
    chips: ['Aprovechamiento', 'Chatarra', 'Trazabilidad', '+30 vagones'],
    media: { label: 'foto / video de patio y valorización', image: '/images/valorizacion-hero.jpg' },
    gallery: [
      '/images/servicios/chatarra-clasificada.jpg',
      '/images/servicios/vagones-en-patio.jpg',
      '/images/servicios/montacargas-en-bodega.jpg',
      '/images/servicios/camion-recolector.jpg',
      '/images/servicios/equipo-de-recoleccion.jpg',
      '/images/servicios/personal-capacitado-muta.jpg',
    ],
  },
  {
    slug: 'servicios-industriales',
    num: '04',
    tag: 'Industrial',
    title: 'Servicios industriales complementarios',
    tagline: 'Fabricación de vagones para volquetas, mantenimiento de aires acondicionados y suministro de personal calificado.',
    summary:
      'Fabricación y reparación de vagones para ampirroles y volquetas, mantenimiento de aires acondicionados y suministro de personal calificado.',
    intro: [
      'Además de manufactura, valorización y gestión ambiental, respaldamos a la industria con servicios complementarios: fabricamos y reparamos vagones a la medida para camiones ampirroles y volquetas, con materiales de alta calidad y estándares rigurosos de seguridad y durabilidad.',
      'También damos mantenimiento a equipos de aire acondicionado y ponemos a disposición personal calificado —mecánicos, electricistas, limpieza, poda y mantenimiento general— para la operación diaria de su empresa.',
    ],
    highlights: [
      { title: 'Vagones y volquetas', image: '/images/servicios-industriales-2.jpg', body: 'Fabricación y reparación de vagones a la medida para camiones ampirroles y volquetas, con diseño personalizado.' },
      { title: 'Materiales de alta calidad', image: '/images/servicios-industriales-hero.jpg', body: 'Estándares rigurosos de seguridad y durabilidad en cada vagón fabricado.' },
      { title: 'Aires acondicionados', image: '/images/servicios/aires-acondicionados.jpg', body: 'Técnicos especialistas en mantenimiento preventivo, correctivo, instalación y desinstalación de equipos y bombas.' },
      { title: 'Suministro de personal', image: '/images/servicios/suministro-de-personal.jpg', body: 'Personal capacitado: mecánicos, electricistas, limpieza, poda y mantenimiento general.' },
    ],
    chips: ['Vagones', 'Volquetas', 'Aires acondicionados', 'Personal calificado'],
    media: { label: 'foto / video de fabricación de vagones', image: '/images/servicios-industriales-hero.jpg' },
    gallery: [
      '/images/servicios-industriales-1.jpg',
      '/images/servicios-industriales-2.jpg',
      '/images/servicios-industriales-3.jpg',
      '/images/servicios/planta-industrial.jpg',
      '/images/servicios/separacion-de-residuos.jpg',
    ],
  },
];

export const getLinea = (slug: string): Linea | undefined => lineas.find((l) => l.slug === slug);
