import { Product } from '../../../core/models/product.model';
import { SeoConfig } from '../../../core/models/seo-config.model';

import { APP_SHARED_INFO } from '../../../core/config/app-info';

export const LANDING_PAGES_DATA = {
  hero: {
    originCopy: {
      rio: {
        eyebrow: 'Pescado de río · Magangué, Bolívar',
        text: 'Comprado cada mañana a pescadores artesanales del Magdalena. Pídelo por WhatsApp y te llega con cadena de frío.',
      },
      cultivo: {
        eyebrow: 'Pescado de cultivo · Magangué, Bolívar',
        text: 'Criada en cultivos piscícolas y seleccionada a diario. Pídela por WhatsApp y te llega con cadena de frío.',
      },
    },
    /** H1 de la página (solo para lectores de pantalla y buscadores; se conserva el actual). */
    title: 'Del río a tu mesa,\nfrescura que se siente.',
    selectorLabel: 'Elige tu pescado',
    /** Cambio automático de producto, en milisegundos. */
    autoplayMs: 5000,
  },
  trustBar: {
    /** Nombre de la cinta para lectores de pantalla. */
    label: 'Ciudades a las que llegamos',
    cities: ['Magangué', 'Mompox', 'Cartagena', 'Barranquilla', 'Sincelejo', 'Todo el país'],
  },
  products: {
    title: 'Un pescado para cada antojo',
    description:
      'Vendemos por kilo. El precio por kilo depende de la talla, es decir, del peso de cada pescado: elige la talla y te mostramos su precio.',
    originLabels: {
      rio: 'Río Magdalena',
      cultivo: 'Cultivo piscícola',
    },
    seasonNotice: {
      icon: 'swap_vert' as const,
      title: 'Los precios cambian con la temporada',
      text: 'En subienda bajan y en Semana Santa suben. Confirma el precio del día por WhatsApp antes de pedir.',
    },
    bulk: {
      eyebrow: 'Para negocios',
      title: 'Surtido por mayor',
      presentation: 'Precios por volumen',
      description: 'Restaurantes, revendedores y plazas de mercado.',
      benefits: [
        { icon: 'balance' as const, title: 'Precio', detail: 'por volumen' },
        { icon: 'shuffle' as const, title: 'Mezcla', detail: 'a tu gusto' },
        { icon: 'local_shipping' as const, title: 'Entrega', detail: 'programada' },
      ],
      /** Recortes que se apilan en la tarjeta (slugs de `items`). */
      cutouts: ['bagre', 'cachama', 'mojarra-roja'],
      note: 'Pedido a tu medida',
      ctaText: 'Cotizar',
      whatsappTopic: 'surtido por mayor',
    },
    items: [
      {
        name: 'Bocachico',
        slug: 'bocachico',
        origin: 'rio',
        description: 'Pescado de río, de sabor intenso y textura firme, perfecto para asar.',
        image: '/product-bocachico.webp',
        imageAlt: 'Bocachico fresco entero capturado en el río Magdalena, ideal para asar o sudar.',
        weight: '150–600 g',
        season: 'Todo el año',
        price: 16000,
        availability: 'En Stock',
        presentation: 'Entero · limpio y escamado',
        shortDescription: 'Sabor intenso, ideal para asar o frito.',
        sizes: [
          { label: 'Pequeño', weightRange: '150–250 g', pricePerKg: 12000 },
          { label: 'Mediano', weightRange: '250–400 g', pricePerKg: 14000 },
          { label: 'Grande', weightRange: '400–600 g', pricePerKg: 16000 },
        ],
        cutout: {
          basePath: '/productos/bocachico',
          widths: [160, 480, 800, 1200, 1600],
          aspectRatio: 2.538,
        },
        theme: {
          background: 'bg-v-azul',
          word: 'text-v-amarillo',
          text: 'text-white',
          outline: 'outline-white',
        },
      },
      {
        name: 'Bagre',
        slug: 'bagre',
        origin: 'rio',
        description: 'Pescado de río de carne blanca y suave, ideal para freír o sudar.',
        image: '/product-bagre.webp',
        imageAlt: 'Cortes frescos de Bagre del río Magdalena listo para su venta y preparación.',
        weight: '2 kg o más',
        season: 'Todo el año',
        price: 24000,
        availability: 'En Stock',
        presentation: 'Entero · en postas',
        shortDescription: 'Carne blanca y suave, sin espinas.',
        sizes: [
          { label: 'Pequeño', weightRange: '2–4 kg', pricePerKg: 20000 },
          { label: 'Mediano', weightRange: '4–7 kg', pricePerKg: 22000 },
          { label: 'Grande', weightRange: '+7 kg', pricePerKg: 24000 },
        ],
        cutout: {
          basePath: '/productos/bagre',
          widths: [160, 480, 800, 1200, 1600],
          aspectRatio: 3.116,
        },
        theme: {
          background: 'bg-v-amarillo',
          word: 'text-v-naranja',
          text: 'text-v-tinta',
          outline: 'outline-v-tinta',
        },
      },
      {
        name: 'Mojarra roja',
        slug: 'mojarra-roja',
        origin: 'cultivo',
        description:
          'Mojarra roja de cultivo piscícola, versátil y deliciosa, ideal para freír entera o en filetes.',
        image: '/product-mojarra.webp',
        imageAlt: 'Mojarra roja fresca de cultivo piscícola, entera y limpia.',
        weight: '200–600 g',
        season: 'Todo el año',
        price: 16000,
        availability: 'En Stock',
        presentation: 'Entera · limpia',
        shortDescription: 'La clásica costeña, frita entera.',
        sizes: [
          { label: 'Pequeño', weightRange: '200–300 g', pricePerKg: 12000 },
          { label: 'Mediano', weightRange: '300–450 g', pricePerKg: 14000 },
          { label: 'Grande', weightRange: '450–600 g', pricePerKg: 16000 },
        ],
        cutout: {
          basePath: '/productos/mojarra-roja',
          widths: [160, 480, 800, 1200],
          aspectRatio: 1.363,
        },
        theme: {
          background: 'bg-v-naranja',
          word: 'text-v-rosa',
          text: 'text-v-tinta',
          outline: 'outline-v-tinta',
        },
      },
      {
        name: 'Mojarra negra',
        slug: 'mojarra-negra',
        origin: 'rio',
        description:
          'Mojarra negra del río Magdalena, económica y rendidora: entera, en filete o sudada.',
        image: '/productos/mojarra-negra-800.webp',
        imageAlt: 'Mojarras negras frescas del río Magdalena, enteras.',
        weight: '200–600 g',
        season: 'Todo el año',
        price: 14000,
        availability: 'En Stock',
        presentation: 'Entera · en filete',
        shortDescription: 'Económica: entera, en filete o sudada.',
        sizes: [
          { label: 'Pequeño', weightRange: '200–300 g', pricePerKg: 10000 },
          { label: 'Mediano', weightRange: '300–450 g', pricePerKg: 12000 },
          { label: 'Grande', weightRange: '450–600 g', pricePerKg: 14000 },
        ],
        cutout: {
          basePath: '/productos/mojarra-negra',
          widths: [160, 480, 800, 1200],
          aspectRatio: 1.742,
        },
        theme: {
          background: 'bg-v-rosa',
          word: 'text-v-azul',
          text: 'text-v-tinta',
          outline: 'outline-v-tinta',
        },
      },
      {
        name: 'Cachama',
        slug: 'cachama',
        origin: 'cultivo',
        description: 'Cachama de cultivo piscícola, de carne jugosa y gruesa, ideal a la parrilla.',
        image: '/productos/cachama-800.webp',
        imageAlt: 'Cachamas frescas de cultivo piscícola, enteras.',
        weight: '300 g–1,2 kg',
        season: 'Todo el año',
        price: 12000,
        availability: 'En Stock',
        presentation: 'Entera · limpia',
        shortDescription: 'Jugosa y gruesa, ideal a la parrilla.',
        sizes: [
          { label: 'Pequeño', weightRange: '300–500 g', pricePerKg: 8000 },
          { label: 'Mediano', weightRange: '500–800 g', pricePerKg: 10000 },
          { label: 'Grande', weightRange: '0,8–1,2 kg', pricePerKg: 12000 },
        ],
        cutout: {
          basePath: '/productos/cachama',
          widths: [160, 480, 800, 1200],
          aspectRatio: 0.982,
        },
        theme: {
          background: 'bg-v-celeste',
          word: 'text-v-azul',
          text: 'text-v-tinta',
          outline: 'outline-v-tinta',
        },
      },
    ] as Product[],
  },
  uses: {
    title: '¿Para qué\nlo necesitas?',
    listLabel: 'Usos del pescado',
    prevLabel: 'Ver el uso anterior',
    nextLabel: 'Ver el uso siguiente',
    /** Textos de Casa, Semana Santa, Eventos y Reventa: borrador pendiente de confirmar con la comercializadora. */
    items: [
      {
        id: 'restaurante',
        label: 'Restaurante',
        text: 'Precios por volumen y entregas programadas para tu cocina.',
        ctaText: 'Cotizar por mayor',
        whatsappTopic: 'pescado por mayor para mi restaurante',
        image: '/redes/cliente-1',
        imageAlt: 'Cocinero de un restaurante costeño con una mojarra frita, arroz y patacones.',
        background: 'bg-v-azul',
        textColor: 'text-white',
      },
      {
        id: 'casa',
        label: 'Casa',
        text: 'Limpio, escamado y por talla para el almuerzo de la familia. Domicilio gratis en Magangué.',
        ctaText: 'Pedir para la casa',
        whatsappTopic: 'pescado para la casa',
        image: '/redes/cliente-3',
        imageAlt:
          'Manos sosteniendo una mojarra fresca sobre una mesa con hielo, limones y cebolla.',
        background: 'bg-v-amarillo',
        textColor: 'text-v-tinta',
      },
      {
        id: 'semana-santa',
        label: 'Semana Santa',
        text: 'Separa con tiempo tu bocachico y tu bagre: es la semana con más pedidos del año.',
        ctaText: 'Separar mi pedido',
        whatsappTopic: 'pedido para Semana Santa',
        image: '/redes/bocachico',
        imageAlt: 'Bocachicos frescos sobre hielo.',
        background: 'bg-v-naranja',
        textColor: 'text-v-tinta',
      },
      {
        id: 'eventos',
        label: 'Eventos',
        text: 'Fiestas, bautizos y reuniones: te armamos el pedido según el número de invitados.',
        ctaText: 'Cotizar mi evento',
        whatsappTopic: 'pescado para un evento',
        image: '/redes/mojarra',
        imageAlt: 'Mojarras rojas frescas sobre hielo.',
        background: 'bg-v-rosa',
        textColor: 'text-v-tinta',
      },
      {
        id: 'reventa',
        label: 'Reventa',
        text: 'Surtido para tiendas, plazas y revendedores, con entrega programada y cadena de frío.',
        ctaText: 'Cotizar para reventa',
        whatsappTopic: 'pescado para reventa',
        image: '/redes/cliente-2',
        imageAlt:
          'Camión refrigerado de Comercializadora Neymar descargando pescado en el mercado de Bazurto, Cartagena.',
        background: 'bg-v-celeste',
        textColor: 'text-v-tinta',
      },
    ],
  },
  howToOrder: {
    title: 'Pedir es así de fácil',
    steps: [
      {
        number: '01',
        label: 'Elige',
        text: 'Mira el catálogo y escoge el pescado del día.',
        cutout: 'bocachico',
        background: 'bg-v-amarillo',
        textColor: 'text-v-tinta',
      },
      {
        number: '02',
        label: 'Escríbenos',
        text: 'Te llega el pedido a WhatsApp con el producto ya escrito.',
        cutout: 'mojarra-roja',
        background: 'bg-v-rosa',
        textColor: 'text-v-tinta',
      },
      {
        number: '03',
        label: 'Recíbelo',
        text: 'Domicilio en Magangué o envío con cadena de frío.',
        cutout: 'bagre',
        background: 'bg-v-azul',
        textColor: 'text-white',
      },
    ],
  },
  shipping: {
    title: 'Llegamos a\ntu ciudad',
    facts: [
      { label: 'Horario de pedidos', value: 'Lun a sáb · 7 a. m. a 5 p. m.' },
      { label: 'En Magangué', value: 'Domicilio gratis' },
      { label: 'Resto del país', value: 'Envío con cadena de frío' },
    ],
    note: 'Llevamos a Magangué, Mompox, Cartagena, Barranquilla, Sincelejo y el resto de Colombia. ¿Tu ciudad no está? Escríbenos y lo coordinamos.',
  },
  social: {
    title: 'Síguenos en redes',
    accounts: [
      {
        network: 'instagram' as const,
        name: 'Instagram',
        handle: '@comercializadoraneymar',
        url: APP_SHARED_INFO.social.instagram,
        iconBox: 'bg-v-rosa',
        iconColor: '#141414',
      },
      {
        network: 'facebook' as const,
        name: 'Facebook',
        handle: '/comercializadoraneymar',
        url: APP_SHARED_INFO.social.facebook,
        iconBox: 'bg-v-azul',
        iconColor: '#FFFFFF',
      },
    ],
    posts: [
      {
        image: '/redes/bagre',
        alt: 'Bagres frescos con limón sobre hielo.',
        network: 'instagram' as const,
      },
      {
        image: '/redes/bocachico',
        alt: 'Bocachicos frescos sobre hielo.',
        network: 'facebook' as const,
      },
      {
        image: '/redes/mojarra',
        alt: 'Mojarras rojas frescas sobre hielo.',
        network: 'instagram' as const,
      },
      {
        image: '/redes/nosotros',
        alt: 'Empleado de la comercializadora organizando pescado en el local.',
        network: 'facebook' as const,
      },
      {
        image: '/redes/cliente-1',
        alt: 'Cocinero con una mojarra frita en un restaurante costeño.',
        network: 'instagram' as const,
      },
      {
        image: '/redes/hero-rio',
        alt: 'Atardecer sobre el río Magdalena.',
        network: 'facebook' as const,
      },
    ],
  },
  seo: {
    title: 'Pescado Fresco de Río - Venta al por Mayor y Detal',
    description:
      'Compra pescado fresco del río Magdalena. Bagre, Bocachico, Tilapia y más. Neymar en Magangué: calidad, frescura y envíos a toda Colombia.',
    keywords:
      'pescado fresco, pescado de río, magdalena, magangué, venta de pescado, bagre, bocachico, mojarra, comercializadora de pescado',
    robots: 'index, follow',
    canonical: 'https://comercializadora-neymar.com/',
    datePublished: '2025-01-01T00:00:00Z',
    dateModified: new Date().toISOString(),
  } as SeoConfig,
  map: {
    title: 'Visítanos',
    addressLines: ['Av. La Candelaria, Cra. 3 #20-29', 'Vía a Yatí, Magangué, Bolívar'],
    schedule: [
      { day: 'Lunes a sábado', hours: '7:00 a. m. – 5:00 p. m.' },
      { day: 'Domingo', hours: '9:00 a. m. – 12:00 m.' },
    ],
    phoneLabel: 'Teléfono y WhatsApp',
    directionsText: 'Cómo llegar',
    mapTitle: 'Mapa: ubicación de Comercializadora Neymar en Magangué, Bolívar',
    // Embed público de la ficha de Google (Compartir › Incorporar un mapa): no usa API key.
    embedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3938.064751745224!2d-74.74274009999999!3d9.238507!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e5ec7eabc9796ef%3A0x31dc40808f9800da!2sComercializadora%20Neymar%20-%20Pesquera%20y%20Distribuci%C3%B3n!5e0!3m2!1ses-419!2sco!4v1796259683931!5m2!1ses-419!2sco',
    directionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=Comercializadora+Neymar+Magangu%C3%A9+Bol%C3%ADvar',
    cutout: 'mojarra-roja',
  },
  testimonials: {
    title: 'Lo que dicen\nen el puerto',
    subtitle: 'Clientes de Magangué, Cartagena y Barranquilla.',
    items: [
      {
        name: 'Restaurante Típico',
        city: 'Magangué',
        text: 'La frescura del pescado es incomparable. Nuestros clientes notan la diferencia.',
      },
      {
        name: 'Mercado Central',
        city: 'Cartagena',
        text: 'Entrega rápida y producto de calidad. Cumplidos siempre.',
      },
      {
        name: 'Chef Hogar',
        city: 'Barranquilla',
        text: 'Apoyo directo a los pescadores. Es lo que buscábamos.',
      },
    ],
  },
  ctaFinal: {
    title: '¿Qué vas a pedir hoy?',
    cutout: 'bagre',
  },
  faq: {
    title: 'Preguntas Frecuentes',
    subtitle: 'FAQ',
    description: '¿Tienes preguntas? Aquí en esta sección te ayudamos a resolverlas.',
    items: [
      {
        question:
          '¿Cómo puedo solicitar un catálogo actualizado de los productos y de sus precios?',
        answer:
          'Si deseas comunicarte directamente con un asesor de ventas puedes llamar al siguiente número (+57) 314 805 8632 y recibirás atención personalizada resolviendo todas tus inquietudes y dudas.',
      },
      {
        question: '¿Qué métodos de pago manejan?',
        answer:
          'Manejamos distintos métodos de pago como lo son pago directo, o pago por transferencia.',
      },
      {
        question: '¿Cuentan con un punto físico?',
        answer:
          'Tenemos el gusto de darte a conocer nuestras instalaciones físicas y productos directamente en Avenida la Candelaria, Cra. 3 #20-29, Magangué, via a yati.',
      },
      {
        question: '¿Se pueden realizar cambios o devoluciones del producto?',
        answer:
          'Se realizan devoluciones teniendo en cuenta lo siguiente: 1. Producto distinto al solicitado por el cliente. 2. Alimento que no cumpla los estándares de calidad que siempre manejamos como comercializadores.',
      },
      {
        question: '¿Se realizan envíos a nivel nacional o domicilios a lugares aledaños?',
        answer:
          'Sí contamos con un sistema de logística organizado y con gran disponibilidad de entrega de la mercancía directamente al consumidor a nivel local y nacional. Priorizando el tiempo de entrega establecido, su horario y el cuidado de la mercancía.',
      },
      {
        question: '¿La mercancía solo se entrega directamente por ustedes?',
        answer:
          'Manejamos distinta logística para la entrega como lo es: entrega directa con nosotros, cargue con conductores y vehículos externos o si nuestro cliente desea él puede seleccionar el modo como recoge su mercancía y su conductor preferencial.',
      },
      {
        question: '¿Implementan medidas de cuidado para el consumidor?',
        answer:
          'Como empresa contamos con lineamientos, parámetros y normatividad establecidas por el Ministerio de Salud, cuidando siempre la inocuidad del alimento, para tener un producto de excelente calidad y brindarle lo mejor a nuestro consumidor.',
      },
    ],
  },
};
