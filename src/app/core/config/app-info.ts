export const APP_SHARED_INFO = {
  brand: {
    icono: {
      url: '/logo-comercializadora-neymar.svg',
      /** Versión optimizada (WebP por ancho) generada con `pnpm images`. */
      responsiveBase: '/marca/logo',
      ariaLabel: 'Logo de Comercializadora Neymar',
    },
    subName: 'COMERCIALIZADORA',
    name: 'Neymar',
    description: 'Pesca & Distribución',
    slogan: 'Del río a su mesa, frescura que se nota.',
  },
  razonSocial: 'Comercializadora NEY MAR',
  nit: '1.053.000.737-3',
  social: {
    facebook: 'https://www.facebook.com/comercializadoraneymar/',
    instagram: 'https://www.instagram.com/comercializadora_neymar/',
  },
  contact: {
    phoneStringPrimary: '(+57) 314 805 8632',
    phonePrimary: '+573148058632',
    whatsapp: {
      message: (productName?: string) =>
        productName
          ? `Quiero%20comprar%20${encodeURIComponent(productName)}`
          : 'Hola,%20quisiera%20información',
    },
    phoneStringSecondary: '(+57) 300 357 1923',
    phoneSecondary: '+573003571923',
    email: 'contacto@comercializadora-neymar.com',
    location: 'Avenida la Candelaria, Cra. 3 #20-29, vía a Yatí, Magangué, Bolívar',
    /** Texto del botón principal de pedido por WhatsApp. */
    whatsappCta: 'Pide por WhatsApp',
    /** Hora límite para pedidos del día, visible en la navegación. */
    orderCutoff: 'Pedidos hoy hasta las 5:00\u00a0p.\u00a0m.',
  },
  /** Con espacios que no se parten ("a.\u00a0m."), para que la hora no quede cortada en dos líneas. */
  schedules: [
    'Lunes a sábado: 7:00\u00a0a.\u00a0m. – 5:00\u00a0p.\u00a0m.',
    'Domingo: 9:00\u00a0a.\u00a0m. – 12:00\u00a0m.',
  ],
  /** Versión corta para el pie en celular y tableta. */
  schedulesShort: [
    'Lun – sáb: 7:00\u00a0a.\u00a0m. – 5:00\u00a0p.\u00a0m.',
    'Dom: 9:00\u00a0a.\u00a0m. – 12:00\u00a0m.',
  ],
  homeItem: {
    title: 'Inicio',
    ariaLabel: 'Ir a sección Inicio',
    href: '#inicio',
  },
  navItems: [
    {
      title: 'Catálogo',
      ariaLabel: 'Ir a sección Catálogo',
      href: '#productos',
    },
    {
      title: 'Para qué',
      ariaLabel: 'Ir a sección Para qué lo necesitas',
      href: '#para-que',
    },
    {
      title: 'Cómo pedir',
      ariaLabel: 'Ir a sección Cómo pedir',
      href: '#como-pedir',
    },
    {
      title: 'Envíos',
      ariaLabel: 'Ir a sección Envíos',
      href: '#envios',
    },
    {
      title: 'Visítanos',
      ariaLabel: 'Ir a sección Visítanos',
      href: '#ubicacion',
    },
  ],

  legalItems: [
    {
      title: 'Política de privacidad',
      ariaLabel: 'Abrir pagina de Política de Privacidad',
      href: 'politicas-de-privacidad',
    },
    {
      title: 'Términos y condiciones',
      ariaLabel: 'Abrir pagina de Términos y Condiciones',
      href: 'terminos-y-condiciones',
    },
    {
      title: 'Aviso legal',
      ariaLabel: 'Abrir pagina de Aviso Legal',
      href: 'aviso-legal',
    },
  ],
};
