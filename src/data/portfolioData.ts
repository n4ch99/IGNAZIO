export type Lang = 'es' | 'en';
export type ProjectFilter = 'ALL' | 'WEB' | 'BRANDING' | 'ECOMMERCE';
export const STUDIO_EMAIL = 'ignaciocreativestudio@gmail.com';

export interface ProjectItem {
  id: number;
  number: string;
  year: string;
  filter: Exclude<ProjectFilter, 'ALL'>;
  tagEs: string;
  tagEn: string;
  titleEs: string;
  titleEn: string;
  descEs: string;
  descEn: string;
  challengeEs: string;
  challengeEn: string;
  solutionEs: string;
  solutionEn: string;
  deliverablesEs: string[];
  deliverablesEn: string[];
  accent: string;
  domain: string;
  image?: string;
}

export interface ServiceItem {
  num: string;
  code: string;
  title: string;
  desc: string;
  tags: string[];
  highlight?: boolean;
}

export interface TestimonialItem {
  quote: string;
  author: string;
  initials: string;
  avatarBg: string;
  avatar?: string;
}

export interface FaqItem {
  num: string;
  q: string;
  a: string;
}

export const RIBBON_WORDS: Record<Lang, string[]> = {
  es: ['DISEÑO WEB', 'BRANDING', 'FRAMER EXPERT', 'E-COMMERCE', 'UX / UI', 'ESTRATEGIA DIGITAL'],
  en: ['WEB DESIGN', 'BRANDING', 'FRAMER EXPERT', 'E-COMMERCE', 'UX / UI', 'DIGITAL STRATEGY'],
};

export const I18N = {
  es: {
    nav: {
      projects: 'Proyectos',
      services: 'Servicios',
      about: 'Sobre mí',
      process: 'Proceso',
      faq: 'FAQ',
      cta: 'Iniciar proyecto',
    },
    hero: {
      metaLeft: 'ESTUDIO DIGITAL & BRANDING — MENDOZA, AR',
      availabilityNote: 'RESPUESTA EN MENOS DE 24 HS - CUPOS ABIERTOS',
      subtitlePre: 'Desarrollo ',
      subtitleBold1: 'soluciones digitales a medida',
      subtitleMid: ' para ayudar a marcas y negocios a ',
      subtitleBold2: 'destacar y crecer',
      subtitlePost: ' en el entorno digital.',
      ctaSecondary: 'Ver nuestro trabajo',
      ctaPrimary: 'Empezá tu proyecto',
    },
    projects: {
      kicker: '01 / PROYECTOS SELECCIONADOS',
      heading: 'Trabajos recientes.',
      subtitle:
        'Cada proyecto es una oportunidad para crear algo diferente. Acá podés conocer algunos de los trabajos en los que fui dando forma a nuevas ideas.',
      viewAll: 'Ver todos',
      p1Title: 'Ucodent Clínica',
      p1Desc:
        'Diseño y desarrollo del sitio web para presentar sus servicios con claridad, generar confianza, fortalecer su presencia digital y mejorar la conversión.',
      p2Title: 'Paranoid Music Shop',
      p2Desc:
        'Dirección de arte, identidad digital y tienda online con estética vintage para marca independiente de música e indumentaria.',
      p3Title: 'Servicios & Consultorías',
      p3Desc:
        'Sitio web editorial para chef consultor que presenta sus servicios gastronómicos, portafolio de platos y proyectos, y trayectoria profesional en una experiencia sobria y persuasiva.',
      viewCase: 'Ver caso de estudio',
    },
    services: {
      kicker: '02 / SERVICIOS',
      heading: '¿CÓMO PODEMOS DARLE FORMA A TU PROYECTO?',
      cta: 'Consultar',
    },
    stats: {
      s1Label: 'DISEÑO A MEDIDA',
      s2Unit: 'SEM',
      s2Label: 'ENTREGA ÁGIL',
      s3Label: 'CLIENTES SATISFECHOS',
      s4Mid: 'a',
      s4Label: 'TRATO DIRECTO',
    },
    testimonials: {
      kicker: '03 / TESTIMONIOS',
      heading: 'LO QUE DICE LA GENTE',
      sourceLabel: 'Reseña de Google',
    },
    about: {
      kicker: '04 / SOBRE MÍ',
      roleTop: 'DISEÑADOR & FUNDADOR',
      badge: 'Nacho — Director Creativo',
      headingLead: 'Hola, soy Ignacio Quiroga, diseñador web. ',
      headingMuted: 'Transformo ideas en soluciones digitales para marcas que buscan crecer.',
      p1: 'Mi camino en el mundo digital comenzó en 2023, a partir de una oportunidad laboral que despertó mi interés por el diseño y la tecnología.',
      p2: 'Hoy, mi trabajo consiste en ayudar a personas, profesionales y negocios a llevar sus ideas al mundo digital, transformándolas en soluciones que combinan estética, funcionalidad y estrategia.',
      p3: 'Creo que un buen trabajo web no tiene que ser solamente atractivo. Tiene que tener un propósito, resolver necesidades reales, comunicar el valor de una marca y convertirse en una herramienta que ayude a impulsar un negocio.',
      p4: 'Trabajo de manera independiente y mantengo un trato directo con cada persona que confía en mí. Desde las primeras ideas hasta el resultado final, con un proceso claro, personalizado y enfocado en conseguir resultados.',
    },
    process: {
      kicker: '05 / PROCESO DE TRABAJO',
      heading: 'Cuatro etapas para dar forma a cada proyecto.',
      subtitle:
        'Organizo cada proyecto en cuatro etapas bien definidas para trabajar con organización, mantener una comunicación fluida y conseguir resultados sin complicaciones.',
      p1Title: 'Descubrimiento & Estrategia',
      p1Desc:
        'Analizamos tu marca, audiencia y objetivos en una sesión inicial para definir arquitectura, referencias y alcance exacto.',
      p2Title: 'Diseño & Experiencia',
      p2Desc:
        'Damos forma a la idea y la convertimos en una experiencia visual. Definimos la estructura y la identidad digital, cuidando cada detalle para que el diseño y la funcionalidad trabajen en conjunto, creando una web intuitiva, atractiva y coherente con tu negocio.',
      p3Title: 'Desarrollo Web',
      p3Desc:
        'Convertimos el diseño en una solución digital sólida y funcional. Construimos cada sección, integramos las funcionalidades necesarias y optimizamos el rendimiento para lograr una web eficiente, intuitiva y preparada para crecer.',
      p4Title: 'Lanzamiento & Entrega',
      p4Desc:
        'Conectamos tu dominio, realizamos pruebas finales y te entrego el control total junto con una guía breve para editar contenidos.',
    },
    faq: {
      kicker: '06 / PREGUNTAS FRECUENTES',
      heading: 'PREGUNTAS Y RESPUESTAS',
      subtitle:
        'Todo lo que necesitás saber sobre tiempos, metodología y entregables antes de iniciar tu proyecto.',
      cta: '¿Tenés otra duda? Escribime por WhatsApp',
    },
    cta: {
      badge: 'DISPONIBLE PARA NUEVOS PROYECTOS',
      heading: '¿Listo para llevar tu marca al siguiente nivel?',
      subtitle:
        'Contame qué tenés en mente y armamos una propuesta clara y a medida en menos de 24 horas.',
      primary: 'Iniciar proyecto',
      copied: '¡Email copiado!',
    },
    footer: {
      navTitle: 'NAVEGACIÓN',
      navProjects: 'Proyectos seleccionados',
      navServices: 'Servicios',
      navAbout: 'Sobre mí',
      navProcess: 'Proceso de trabajo',
      navFaq: 'Preguntas frecuentes',
      connectTitle: 'CONECTEMOS',
      whatsapp: 'WhatsApp Directo ↗',
      locTitle: 'UBICACIÓN',
      locSub: 'Trabajando con clientes de todo el mundo.',
    },
    modal: {
      caseStudy: 'CASO DE ESTUDIO',
      challengeLabel: 'EL DESAFÍO',
      solutionLabel: 'LA SOLUCIÓN',
      similarCta: 'Quiero algo similar',
    },
    brief: {
      badge: 'NUEVO PROYECTO',
      heading: 'Contame sobre tu idea',
      subtitle: 'Completá estos datos breves y te respondo en menos de 24 hs.',
      nameLabel: 'Tu nombre',
      namePlaceholder: 'Ej. Martín Gómez',
      contactLabel: 'Email o WhatsApp',
      contactPlaceholder: 'martin@empresa.com',
      reasonLabel: 'Motivo',
      reasonPlaceholder: 'Ej. Diseño web institucional, rediseño, consulta...',
      summaryLabel: 'Resumen del proyecto',
      summaryPlaceholder:
        'Contame qué hace tu marca, qué objetivos tenés y si ya contás con referencias...',
      submit: 'Enviar consulta ↗',
      submitting: 'Enviando consulta...',
      error:
        'No se pudo enviar en este momento. Probá de nuevo o escribime directo por WhatsApp.',
      whatsappCta: 'O escribime directo por WhatsApp',
      successTitle: '¡Mensaje recibido!',
      successDesc:
        'Gracias por escribir. Ya estoy revisando tu consulta y te contacto hoy mismo.',
      successBtn: 'Volver al portafolio',
    },
    archive: {
      backHome: 'Volver al inicio',
      kicker: '01 / ARCHIVO COMPLETO (2025 — 2026)',
      heading: 'Todos los proyectos.',
      subtitle:
        'Explorá el archivo completo de sitios web, sistemas de identidad visual y experiencias e-commerce desarrolladas para marcas y profesionales.',
      faqKicker: 'PREGUNTAS FRECUENTES',
      viewCase: 'Ver caso',
    },
  },
  en: {
    nav: {
      projects: 'Projects',
      services: 'Services',
      about: 'About',
      process: 'Process',
      faq: 'FAQ',
      cta: 'Start a project',
    },
    hero: {
      metaLeft: 'DIGITAL & BRANDING STUDIO — MENDOZA, AR',
      availabilityNote: 'REPLY IN UNDER 24H - SLOTS OPEN',
      subtitlePre: 'I build ',
      subtitleBold1: 'custom digital solutions',
      subtitleMid: ' to help brands and businesses ',
      subtitleBold2: 'stand out and grow',
      subtitlePost: ' online.',
      ctaSecondary: 'View our work',
      ctaPrimary: 'Start your project',
    },
    projects: {
      kicker: '01 / SELECTED WORK',
      heading: 'Recent projects.',
      subtitle:
        'Every project is an opportunity to create something different. Here you can explore some of the work where I brought new ideas to life.',
      viewAll: 'View all',
      p1Title: 'Ucodent Clinic',
      p1Desc:
        'Website design and development to clearly showcase their services, build trust, strengthen their digital presence, and improve conversion.',
      p2Title: 'Paranoid Music Shop',
      p2Desc:
        'Art direction, digital identity, and e-commerce storefront with a vintage aesthetic for an independent music & apparel label.',
      p3Title: 'Services & Consulting',
      p3Desc:
        'Editorial website for a culinary consultant showcasing gastronomic services, signature dishes portfolio, and career milestones.',
      viewCase: 'View case study',
    },
    services: {
      kicker: '02 / SERVICES',
      heading: 'HOW CAN WE SHAPE YOUR PROJECT?',
      cta: 'Inquire',
    },
    stats: {
      s1Label: 'CUSTOM DESIGN',
      s2Unit: 'WKS',
      s2Label: 'AGILE DELIVERY',
      s3Label: 'SATISFIED CLIENTS',
      s4Mid: 'on',
      s4Label: 'DIRECT COLLAB',
    },
    testimonials: {
      kicker: '03 / TESTIMONIALS',
      heading: 'What our clients say.',
      sourceLabel: 'Google Review',
    },
    about: {
      kicker: '04 / ABOUT ME',
      roleTop: 'DESIGNER & FOUNDER',
      badge: 'Nacho — Creative Director',
      headingLead: 'Hi, I’m Ignacio Quiroga, web designer. ',
      headingMuted: 'I turn ideas into digital solutions for brands looking to grow.',
      p1: 'My journey in the digital world began in 2023, sparked by a work opportunity that awakened my passion for design and technology.',
      p2: 'Today, my work focuses on helping individuals, professionals, and businesses bring their ideas online—transforming them into solutions that blend aesthetics, functionality, and strategy.',
      p3: 'I believe great web design shouldn’t just look good. It must serve a clear purpose, solve real needs, communicate a brand’s true value, and become a tool that drives business growth.',
      p4: 'I work independently and maintain direct communication with every person who trusts me—from early concepts to the final launch, through a clear, tailored, results-driven process.',
    },
    process: {
      kicker: '05 / WORK PROCESS',
      heading: 'Four stages to shape every project.',
      subtitle:
        'I structure each project into four well-defined phases to stay organized, maintain smooth communication, and deliver results without friction.',
      p1Title: 'Discovery & Strategy',
      p1Desc:
        'We analyze your brand, audience, and goals in a kickoff session to define architecture, references, and exact scope.',
      p2Title: 'Design & Experience',
      p2Desc:
        'We shape the idea into a visual experience, defining structure and digital identity so aesthetics and usability work seamlessly together.',
      p3Title: 'Web Development',
      p3Desc:
        'We turn design into a solid, fast, functional digital product with every integration and performance optimization in place.',
      p4Title: 'Launch & Handover',
      p4Desc:
        'We connect your domain, run final QA checks, and hand over full ownership along with a concise guide to manage your content.',
    },
    faq: {
      kicker: '06 / FREQUENTLY ASKED QUESTIONS',
      heading: 'QUESTIONS & ANSWERS',
      subtitle:
        'Everything you need to know about timelines, workflow, and deliverables before starting your project.',
      cta: 'Have another question? Message me on WhatsApp',
    },
    cta: {
      badge: 'AVAILABLE FOR NEW PROJECTS',
      heading: 'Ready to take your brand to the next level?',
      subtitle:
        'Tell me what you have in mind and I will prepare a clear, tailored proposal in under 24 hours.',
      primary: 'Start a project',
      copied: 'Email copied!',
    },
    footer: {
      navTitle: 'NAVIGATION',
      navProjects: 'Selected projects',
      navServices: 'Services',
      navAbout: 'About me',
      navProcess: 'Work process',
      navFaq: 'FAQ',
      connectTitle: 'CONNECT',
      whatsapp: 'Direct WhatsApp ↗',
      locTitle: 'LOCATION',
      locSub: 'Working with clients worldwide.',
    },
    modal: {
      caseStudy: 'CASE STUDY',
      challengeLabel: 'THE CHALLENGE',
      solutionLabel: 'THE SOLUTION',
      similarCta: 'I want something similar',
    },
    brief: {
      badge: 'NEW PROJECT',
      heading: 'Tell me about your idea',
      subtitle:
        'Fill in these quick details and I will get back to you within 24 hours.',
      nameLabel: 'Your name',
      namePlaceholder: 'e.g. Martin Gomez',
      contactLabel: 'Email or WhatsApp',
      contactPlaceholder: 'martin@company.com',
      reasonLabel: 'Reason',
      reasonPlaceholder: 'e.g. Website design, redesign, inquiry...',
      summaryLabel: 'Project summary',
      summaryPlaceholder:
        'Tell me about your brand, your goals, and any references you already have...',
      submit: 'Send inquiry ↗',
      submitting: 'Sending inquiry...',
      error:
        'Could not send right now. Please try again or message me directly on WhatsApp.',
      whatsappCta: 'Or message me directly on WhatsApp',
      successTitle: 'Message received!',
      successDesc:
        'Thanks for reaching out. I am reviewing your brief and will reply today.',
      successBtn: 'Back to portfolio',
    },
    archive: {
      backHome: 'Back to home',
      kicker: '01 / COMPLETE ARCHIVE (2025 — 2026)',
      heading: 'All projects.',
      subtitle:
        'Explore the complete archive of websites, visual identity systems, and e-commerce experiences built for brands and professionals.',
      faqKicker: 'FREQUENTLY ASKED QUESTIONS',
      viewCase: 'View case',
    },
  },
} as const;

export const ALL_PROJECTS_ARCHIVE: ProjectItem[] = [
  {
    id: 0,
    number: '01',
    year: '2026',
    filter: 'WEB',
    tagEs: 'WEB CORPORATIVA',
    tagEn: 'CORPORATE WEB',
    titleEs: 'Ucodent Clínica',
    titleEn: 'Ucodent Clinic',
    descEs:
      'Diseño y desarrollo del sitio web para presentar sus servicios con claridad, generar confianza, fortalecer su presencia digital y mejorar la conversión.',
    descEn:
      'Website design and development to clearly showcase their services, build trust, strengthen their digital presence, and improve conversion.',
    challengeEs:
      'El sitio anterior tenía una navegación confusa en celulares y obligaba a los pacientes a llamar por teléfono para consultar especialidades.',
    challengeEn:
      'The previous site had confusing mobile navigation and forced patients to call by phone just to check specialties.',
    solutionEs:
      'Diseñamos una arquitectura limpia con acceso directo a especialidades, sedes y reserva rápida de turnos en menos de 3 clics.',
    solutionEn:
      'We built a clean architecture with instant access to specialties, clinics, and rapid appointment booking in under 3 clicks.',
    deliverablesEs: ['UX/UI Design', 'Desarrollo Framer', 'SEO Local', '+48% Conversión'],
    deliverablesEn: ['UX/UI Design', 'Framer Build', 'Local SEO', '+48% Conversion'],
    accent: 'from-sky-500/25 via-zinc-900 to-zinc-950',
    domain: 'ucodent.com.ar',
    image: './assets/aistudio/Ucodent_4b29944b.png',
  },
  {
    id: 1,
    number: '02',
    year: '2026',
    filter: 'ECOMMERCE',
    tagEs: 'E-COMMERCE • ART DIRECTION',
    tagEn: 'E-COMMERCE • ART DIRECTION',
    titleEs: 'Paranoid Music Shop',
    titleEn: 'Paranoid Music Shop',
    descEs:
      'Dirección de arte, identidad digital y tienda online con estética vintage para marca independiente de música e indumentaria.',
    descEn:
      'Art direction, digital identity, and e-commerce storefront with a vintage aesthetic for an independent music & apparel label.',
    challengeEs:
      'Ordenar un catálogo variado de vinilos, música e indumentaria dentro de una misma tienda online sin perder coherencia estética ni complicar el proceso de compra.',
    challengeEn:
      'Organize a diverse catalog of vinyls, music, and apparel within a single online store without losing aesthetic coherence or complicating checkout.',
    solutionEs:
      'Creamos una tienda editorial de alto contraste con fichas de producto inmersivas, vista rápida y checkout optimizado para lanzamientos.',
    solutionEn:
      'We crafted a high-contrast editorial storefront with immersive product cards, quick views, and drop-ready checkout.',
    deliverablesEs: ['Dirección de Arte', 'Tienda Online', 'Identidad Visual', 'UI/UX'],
    deliverablesEn: ['Art Direction', 'E-Commerce', 'Visual Identity', 'UI/UX'],
    accent: 'from-amber-500/25 via-stone-900 to-zinc-950',
    domain: 'paranoidstore.ar',
    image: './assets/aistudio/Paranoid_1d775ddc.png',
  },
  {
    id: 2,
    number: '03',
    year: '2026',
    filter: 'WEB',
    tagEs: 'WEB SERVICIOS • CONSULTORÍA',
    tagEn: 'SERVICES WEB • CONSULTING',
    titleEs: 'Servicios & Consultorías',
    titleEn: 'Services & Consulting',
    descEs:
      'Sitio web editorial para chef consultor que presenta sus servicios gastronómicos, portafolio de platos y proyectos, y trayectoria profesional.',
    descEn:
      'Editorial website for a culinary consultant showcasing gastronomic services, signature dishes portfolio, and career milestones.',
    challengeEs:
      'Unificar en un solo espacio la propuesta de consultoría para restaurantes junto con un portafolio visual que muestre sus experiencias privadas.',
    challengeEn:
      'Unify restaurant consulting services alongside a visual portfolio showcasing private dining experiences in a single space.',
    solutionEs:
      'Desarrollamos una web sobria de ritmo editorial con bloques claros de servicios, galería de proyectos y agenda directa de consultoría.',
    solutionEn:
      'We created an understated editorial website with clear service modules, project gallery, and direct consulting booking.',
    deliverablesEs: ['Diseño Editorial', 'Portfolio Web', 'Copywriting UX', 'Responsive'],
    deliverablesEn: ['Editorial Design', 'Web Portfolio', 'UX Copywriting', 'Responsive'],
    accent: 'from-amber-300/20 via-neutral-900 to-zinc-950',
    domain: 'atelierculinario.com',
    image: './assets/aistudio/Servicios_y_Consultorias_835cca48.png',
  },
  {
    id: 3,
    number: '04',
    year: '2026',
    filter: 'BRANDING',
    tagEs: 'ARQUITECTURA • WEB INSTITUCIONAL',
    tagEn: 'ARCHITECTURE • CORPORATE WEB',
    titleEs: 'KUBIK',
    titleEn: 'KUBIK',
    descEs:
      'Web institucional y comercial para estudio de arquitectura especializado en diseño de interiores, espacios y desarrollo integral de proyectos desde los primeros bocetos hasta los detalles finales.',
    descEn:
      'Institutional and commercial website for an architecture studio specializing in interior design, spatial design, and end-to-end project development from initial sketches to final details.',
    challengeEs:
      'Presentar la identidad, filosofía y trayectoria del estudio con solidez, generando confianza para convertir visitas en consultas y solicitudes de nuevos proyectos.',
    challengeEn:
      'Present the studio’s identity, philosophy, and track record with rigor, building trust to turn visitors into inquiries and new project requests.',
    solutionEs:
      'Diseñamos una experiencia sobria y estructurada que destaca sus obras realizadas, sus áreas de arquitectura e interiorismo y canales directos de contacto comercial.',
    solutionEn:
      'We designed an understated, structured experience highlighting built works, architecture and interior design services, and direct commercial inquiry channels.',
    deliverablesEs: ['Arquitectura', 'Diseño de Interiores', 'Diseño de Espacios', 'Desarrollo de Proyectos'],
    deliverablesEn: ['Architecture', 'Interior Design', 'Spatial Design', 'Project Development'],
    accent: 'from-zinc-400/20 via-zinc-900 to-zinc-950',
    domain: 'kubikestudio.com.ar',
    image: './assets/aistudio/kubik_bdaeeb7b.png',
  },
  {
    id: 4,
    number: '05',
    year: '2026',
    filter: 'WEB',
    tagEs: 'COACHING • FITNESS WEB',
    tagEn: 'COACHING • FITNESS WEB',
    titleEs: 'FITZORA',
    titleEn: 'FITZORA',
    descEs:
      'Plataforma de coaching deportivo y bienestar que combina ciclismo, entrenamiento de fuerza y recuperación mediante programas personalizados.',
    descEn:
      'Sports coaching and wellness platform combining cycling, strength training, and recovery through personalized programs.',
    challengeEs:
      'Comunicar una propuesta integral de alto rendimiento para ciclistas sin que se perciba como un gimnasio tradicional o una tienda de bicicletas.',
    challengeEn:
      'Communicate a comprehensive high-performance proposition for cyclists without feeling like a traditional gym or bike shop.',
    solutionEs:
      'Diseñamos una web moderna y orientada a la conversión que integra coaching 1:1, ciclismo, fuerza, recuperación y bienestar en una experiencia clara y directa.',
    solutionEn:
      'We designed a modern, conversion-focused site integrating 1:1 coaching, cycling, strength, recovery, and wellness into a clear, seamless experience.',
    deliverablesEs: ['Coaching 1:1', 'Ciclismo & Fuerza', 'Recuperación', 'Bienestar'],
    deliverablesEn: ['1:1 Coaching', 'Cycling & Strength', 'Recovery', 'Wellness'],
    accent: 'from-orange-500/30 via-zinc-900 to-zinc-950',
    domain: 'fitzora.com',
    image: './assets/aistudio/fitzora_f519a0fa.png',
  },
  {
    id: 5,
    number: '06',
    year: '2026',
    filter: 'ECOMMERCE',
    tagEs: 'E-COMMERCE • LUXURY EDITORIAL',
    tagEn: 'E-COMMERCE • LUXURY EDITORIAL',
    titleEs: 'ESSENZA',
    titleEn: 'ESSENZA',
    descEs:
      'Tienda online de perfumería de lujo enfocada en fragancias exclusivas, perfumes de autor y Extrait de Parfum, integrada con secciones editoriales como Our Story, The Atelier y Journal.',
    descEn:
      'Luxury perfumery online store focused on exclusive fragrances, niche scents, and Extrait de Parfum, paired with editorial sections including Our Story, The Atelier, and Journal.',
    challengeEs:
      'Construir una experiencia de e-commerce que transmita el nivel de la alta perfumería selectiva, evitando el formato frío de un catálogo convencional.',
    challengeEn:
      'Build an e-commerce experience that reflects the craft of selective haute perfumery, avoiding the cold feel of a conventional catalog.',
    solutionEs:
      'Diseñamos una tienda de estética editorial y minimalista que equilibra colecciones exclusivas y Extrait de Parfum con narrativa de marca a través de Our Story, The Atelier y Journal.',
    solutionEn:
      'We designed an editorial, minimalist storefront balancing exclusive collections and Extrait de Parfum with brand storytelling through Our Story, The Atelier, and Journal.',
    deliverablesEs: ['Perfumería de Lujo', 'E-Commerce', 'Extrait de Parfum', 'Editorial'],
    deliverablesEn: ['Luxury Perfumery', 'E-Commerce', 'Extrait de Parfum', 'Editorial'],
    accent: 'from-amber-200/20 via-stone-900 to-zinc-950',
    domain: 'essenzaparfums.com',
    image: './assets/aistudio/Essenza_91487ebe.jpeg',
  },
];

export const SERVICES_DATA: Record<Lang, ServiceItem[]> = {
  es: [
    {
      num: '01',
      code: 'WEB DESIGN & DEVELOPMENT',
      title: 'Diseño & Desarrollo Web a Medida',
      desc: 'Sitios web estratégicos, veloces y responsivos diseñados desde cero para posicionar tu marca y convertir visitas en oportunidades reales.',
      tags: ['Landing Pages', 'Sitios Corporativos', 'E-Commerce', 'Responsive'],
    },
    {
      num: '02',
      code: 'BRAND IDENTITY & VISUAL SYSTEMS',
      title: 'Identidad Visual & Branding Digital',
      desc: 'Una marca es mucho más que su logotipo. Es la forma en que se presenta, comunica y construye su propia personalidad.',
      tags: ['Identidad Visual', 'UX/UI', 'Kit de Marca'],
    },
    {
      num: '03',
      code: 'E-COMMERCE EXPERIENCES',
      title: 'Tiendas Online & Catálogos Digitales',
      desc: 'Experiencias de compra fluidas y persuasivas con foco en la presentación del producto, velocidad de carga y cierre sin fricciones.',
      tags: ['E-Commerce', 'Arquitectura de Producto', 'Checkout Optimizado', 'Mobile First'],
    },
    {
      num: '04',
      code: 'SEO & DIGITAL GROWTH',
      title: 'SEO & Posicionamiento Web',
      desc: 'Optimizamos tu sitio para que gane visibilidad en Google, atraiga tráfico calificado y convierta búsquedas en clientes y crecimiento sostenido.',
      tags: ['SEO Técnico', 'Posicionamiento Google', 'Velocidad & Core Vitals', 'Crecimiento Orgánico'],
      highlight: true,
    },
  ],
  en: [
    {
      num: '01',
      code: 'WEB DESIGN & DEVELOPMENT',
      title: 'Custom Web Design & Development',
      desc: 'Strategic, fast, responsive websites crafted from scratch to position your brand and turn visitors into real business opportunities.',
      tags: ['Landing Pages', 'Corporate Sites', 'E-Commerce', 'Responsive'],
    },
    {
      num: '02',
      code: 'BRAND IDENTITY & VISUAL SYSTEMS',
      title: 'Visual Identity & Digital Branding',
      desc: 'A brand is much more than its logo. It is how it presents itself, communicates, and builds its own personality.',
      tags: ['Visual Identity', 'UX/UI', 'Brand Kit'],
    },
    {
      num: '03',
      code: 'E-COMMERCE EXPERIENCES',
      title: 'Online Stores & Digital Catalogs',
      desc: 'Seamless, persuasive shopping experiences focused on product presentation, loading speed, and frictionless conversion.',
      tags: ['E-Commerce', 'Product Architecture', 'Optimized Checkout', 'Mobile First'],
    },
    {
      num: '04',
      code: 'SEO & DIGITAL GROWTH',
      title: 'SEO & Web Positioning',
      desc: 'We optimize your site to boost visibility on Google, attract qualified traffic, and turn searches into clients and sustainable growth.',
      tags: ['Technical SEO', 'Google Ranking', 'Speed & Core Vitals', 'Organic Growth'],
      highlight: true,
    },
  ],
};

export const TESTIMONIALS_DATA: Record<Lang, TestimonialItem[]> = {
  es: [
    {
      quote:
        '“Nacho entendió al toque lo que teníamos en la cabeza. Lo mejor fue poder hablar directo con él y resolver todo rápido, sin vueltas.”',
      author: 'Lucas Ferreyra',
      initials: 'LF',
      avatarBg: 'from-zinc-600 to-zinc-800',
      avatar: './assets/aistudio/Foto_hombre_1_2136eea1.png',
    },
    {
      quote:
        '“La verdad un placer laburar con Ignacio. Cumplió con cada fecha y la tienda quedó con la onda exacta que buscábamos.”',
      author: 'Matías Salgado',
      initials: 'MS',
      avatarBg: 'from-amber-700 to-zinc-800',
      avatar: './assets/aistudio/Foto_hombre_5_e0b7b5f1.png',
    },
    {
      quote:
        '“Necesitábamos una web que no se sintiera fría ni genérica. Con Nacho dimos en la tecla desde el primer boceto.”',
      author: 'Valeria Méndez',
      initials: 'VM',
      avatarBg: 'from-rose-700 to-zinc-800',
      avatar: './assets/aistudio/Foto_mujer_1_f4530f66.png',
    },
    {
      quote:
        '“En pocas semanas ya teníamos la página andando y recibiendo consultas. Ignacio estuvo súper atento a cada detalle.”',
      author: 'Julián Peralta',
      initials: 'JP',
      avatarBg: 'from-orange-700 to-zinc-800',
      avatar: './assets/aistudio/Foto_hombre_2_18767c54.jpg',
    },
    {
      quote:
        '“Nacho diseñó la página web de nuestra cafetería de arte! Un genio total, la página es hermosa y refleja creatividad y profesionalismo, estamos completamente obsesionadas.”',
      author: 'Camila Benítez',
      initials: 'CB',
      avatarBg: 'from-stone-600 to-zinc-800',
      avatar: './assets/aistudio/Foto_mujer_3_0857510d.png',
    },
    {
      quote:
        '“Cero estrés. Le pasé la idea a Ignacio, se encargó de todo y nos entregó una web rápida y fácil de usar.”',
      author: 'Daniela Belen',
      initials: 'DB',
      avatarBg: 'from-slate-600 to-zinc-800',
      avatar: './assets/aistudio/Foto_mujer_2_4cb7afe4.png',
    },
    {
      quote:
        '“Lo que más valoré fue la buena onda y la claridad de Nacho. Siempre respondió rápido y explicó cada paso sin complicarla.”',
      author: 'Sofía Domínguez',
      initials: 'SD',
      avatarBg: 'from-red-700 to-zinc-800',
      avatar: './assets/aistudio/Foto_mujer_4_e77895c2.jpg',
    },
    {
      quote:
        '“Teníamos una idea medio verde y entre charlas con Ignacio quedó un proyecto súper sólido. Volvería a elegirlo sin dudarlo.”',
      author: 'Tomás Herrera',
      initials: 'TH',
      avatarBg: 'from-sky-800 to-zinc-900',
      avatar: './assets/aistudio/Foto_hombre_3_239b1154.jpg',
    },
    {
      quote:
        '“La página se ve increíble en el celular, que es por donde nos llega casi todo el mundo. Un genio Nacho.”',
      author: 'Agustina Lucero',
      initials: 'AL',
      avatarBg: 'from-neutral-600 to-zinc-800',
      avatar: './assets/aistudio/Foto_mujer_5_a3ee66b7.jpg',
    },
    {
      quote:
        '“Trato súper cercano de principio a fin. Ignacio cumplió con todo lo que acordamos y nos dio una mano hasta después de publicar.”',
      author: 'Nicolás Vega',
      initials: 'NV',
      avatarBg: 'from-amber-800 to-zinc-900',
      avatar: './assets/aistudio/Foto_hombre_4_15e97ce1.png',
    },
  ],
  en: [
    {
      quote:
        '“Nacho immediately got what we had in mind. The best part was talking directly with him and sorting everything out quickly.”',
      author: 'Lucas Ferreyra',
      initials: 'LF',
      avatarBg: 'from-zinc-600 to-zinc-800',
      avatar: './assets/aistudio/Foto_hombre_1_2136eea1.png',
    },
    {
      quote:
        '“Honestly a pleasure working with Ignacio. He hit every deadline and the store came out with the exact vibe we wanted.”',
      author: 'Matías Salgado',
      initials: 'MS',
      avatarBg: 'from-amber-700 to-zinc-800',
      avatar: './assets/aistudio/Foto_hombre_5_e0b7b5f1.png',
    },
    {
      quote:
        '“We needed a website that didn’t feel cold or generic. With Nacho we nailed it from the very first draft.”',
      author: 'Valeria Méndez',
      initials: 'VM',
      avatarBg: 'from-rose-700 to-zinc-800',
      avatar: './assets/aistudio/Foto_mujer_1_f4530f66.png',
    },
    {
      quote:
        '“In just a few weeks the site was live and bringing in inquiries. Ignacio was super attentive to every single detail.”',
      author: 'Julián Peralta',
      initials: 'JP',
      avatarBg: 'from-orange-700 to-zinc-800',
      avatar: './assets/aistudio/Foto_hombre_2_18767c54.jpg',
    },
    {
      quote:
        '“Nacho designed the website for our art café! A total genius, the site is gorgeous and reflects creativity and professionalism—we are completely obsessed.”',
      author: 'Camila Benítez',
      initials: 'CB',
      avatarBg: 'from-stone-600 to-zinc-800',
      avatar: './assets/aistudio/Foto_mujer_3_0857510d.png',
    },
    {
      quote:
        '“Zero stress. I shared the idea with Ignacio, he handled everything, and delivered a fast, easy-to-use site.”',
      author: 'Daniela Belen',
      initials: 'DB',
      avatarBg: 'from-slate-600 to-zinc-800',
      avatar: './assets/aistudio/Foto_mujer_2_4cb7afe4.png',
    },
    {
      quote:
        '“What I valued most was Nacho’s great attitude and clarity. He always replied fast and explained every step simply.”',
      author: 'Sofía Domínguez',
      initials: 'SD',
      avatarBg: 'from-red-700 to-zinc-800',
      avatar: './assets/aistudio/Foto_mujer_4_e77895c2.jpg',
    },
    {
      quote:
        '“Our idea was still rough, and chatting with Ignacio turned it into a really solid project. I’d work with him again anytime.”',
      author: 'Tomás Herrera',
      initials: 'TH',
      avatarBg: 'from-sky-800 to-zinc-900',
      avatar: './assets/aistudio/Foto_hombre_3_239b1154.jpg',
    },
    {
      quote:
        '“The site looks amazing on mobile, which is where almost all our visitors come from. Nacho nailed it.”',
      author: 'Agustina Lucero',
      initials: 'AL',
      avatarBg: 'from-neutral-600 to-zinc-800',
      avatar: './assets/aistudio/Foto_mujer_5_a3ee66b7.jpg',
    },
    {
      quote:
        '“Super friendly and direct from start to finish. Ignacio delivered everything we agreed on and even helped after launch.”',
      author: 'Nicolás Vega',
      initials: 'NV',
      avatarBg: 'from-amber-800 to-zinc-900',
      avatar: './assets/aistudio/Foto_hombre_4_15e97ce1.png',
    },
  ],
};

export const FAQ_DATA: Record<Lang, FaqItem[]> = {
  es: [
    {
      num: '01',
      q: '¿Cuánto tiempo demora el desarrollo de un sitio web?',
      a: 'Dependiendo del alcance y complejidad, una landing page estratégica toma entre 1 y 2 semanas, mientras que un sitio institucional completo o e-commerce demora entre 2 y 4 semanas desde la definición inicial.',
    },
    {
      num: '02',
      q: '¿Cómo es la forma de trabajo y comunicación?',
      a: 'Trabajás directamente conmigo de principio a fin, sin intermediarios. Avanzamos por etapas claras con entregas parciales y feedback continuo por WhatsApp o videollamada para que veas el progreso real en todo momento.',
    },
    {
      num: '03',
      q: '¿El sitio queda optimizado para celulares y buscadores (SEO)?',
      a: 'Sí, todos los proyectos se diseñan con enfoque Mobile-First, tiempos de carga ultrarrápidos, estructura semántica limpia y configuración técnica de SEO on-page lista para indexar en Google.',
    },
    {
      num: '04',
      q: '¿Cuánto cuesta desarrollar una página web?',
      a: 'Cada proyecto tiene necesidades diferentes, por eso no trabajo con un precio único para todos. El presupuesto se define según el alcance, las funcionalidades y los objetivos de tu negocio. Podés contarme tu idea y prepararé una propuesta acorde.',
    },
    {
      num: '05',
      q: '¿Qué pasa una vez que entregamos el proyecto?',
      a: 'Te entrego el control total del sitio, dominio y accesos, junto con una guía práctica para que puedas actualizar textos o imágenes fácilmente. Además, cuento con planes opcionales de soporte y evolución continua.',
    },
  ],
  en: [
    {
      num: '01',
      q: 'How long does it take to build a website?',
      a: 'Depending on scope and complexity, a strategic landing page takes 1 to 2 weeks, while a full corporate website or e-commerce store takes between 2 and 4 weeks from kickoff.',
    },
    {
      num: '02',
      q: 'How do workflow and communication work?',
      a: 'You work directly with me from start to finish with no middlemen. We progress through clear milestones with ongoing previews and feedback via WhatsApp or video calls.',
    },
    {
      num: '03',
      q: 'Is the website optimized for mobile devices and SEO?',
      a: 'Yes. Every project is built mobile-first with fast load speeds, clean semantic structure, and on-page technical SEO ready for search engines.',
    },
    {
      num: '04',
      q: 'How much does it cost to develop a website?',
      a: 'Every project has different requirements, which is why I do not use a one-size-fits-all price. The quote is tailored to your scope, features, and business goals. Tell me about your idea and I will prepare a custom proposal.',
    },
    {
      num: '05',
      q: 'What happens once the project is launched?',
      a: 'You receive full ownership of your site, domain, and credentials, along with a practical walkthrough so you can update content easily. Optional ongoing support plans are also available.',
    },
  ],
};
