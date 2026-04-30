import { Product } from '../../../core/models/product.model';
import { SeoConfig } from '../../../core/models/seo-config.model';
import { Service } from '../../../core/models/service.model';

import { environment } from '../../../../environments/environment';

export const LANDING_PAGES_DATA = {
    hero: {
        badge: '— PESCA ARTESANAL DEL MAGDALENA —',
        title: 'Del río a tu mesa,\nfrescura que se siente.',
        imageUrl: '/image-hero.webp',
        imageAlt: 'Atardecer en el río Magdalena desde el punte roncador con vista hacia magangué.',
        subtitle: 'Bagre, bocachico y tilapia capturados a mano por pescadores de Magangué, Bolívar. Tres generaciones trabajando el río Magdalena.',
        ctaButtons: [
            {
                label: 'Pedir por WhatsApp',
                type: 'primary' as const,
                href: 'https://wa.me/+573148058632?text=Hola,%20quisiera%20información',
            },
            {
                label: 'Ver catálogo',
                type: 'secondary' as const,
                href: '#productos',
            },
        ],
    },
    trustBar: {
        items: [
            { value: '+20 años', label: 'TRADICIÓN' },
            { value: '+50 aliados', label: 'CLIENTES/PROVEEDORES' },
            { value: 'Nacional', label: 'COBERTURA' },
            { value: 'Garantizada', label: 'CADENA DE FRÍO' },
        ],
    },
    about: {
        badge: '— NUESTRA HISTORIA —',
        title: 'Trabajo justo con las familias del río Magdalena',
        description:
            'Compramos directo a pescadores artesanales de Magangué. Sin intermediarios, con precios justos y respetando los ciclos del río Magdalena.',
        imageUrl: '/image-about.webp',
        imageAlt: 'Local principal de Comercializadora Neymar dentro de Fundepesca durante un dia te trabajo.',
        linkText: 'link text →',
        commitments: [
            {
                icon: 'verified' as const,
                title: 'Calidad y Frescura',
                description:
                    'Del Río Magdalena a tu mesa, garantizando un producto de calidad e higiene en todos nuestros procesos.',
            },
            {
                icon: 'handshake' as const,
                title: 'Apoyo a lo Local',
                description:
                    'Al comprarnos, apoyas directamente a las familias de pescadores artesanales de Magangué y sus alrededores.',
            },
            {
                icon: 'local_shipping' as const,
                title: 'Logística Confiable',
                description:
                    'Garantizamos la cadena de frío con flota de camiones propios para una entrega puntual y segura en todo el país.',
            },
        ],
    },
    products: {
        badge: '— NUESTRO CATÁLOGO —',
        title: 'Pescados frescos del día',
        description: '',
        defaultImage: '/product-default.webp',
        items: [
            {
                name: 'Bagre',
                description: 'Pescado de río de carne blanca y suave, ideal para freír o sudar.',
                image: '/product-bagre.webp',
                imageAlt: 'Cortes frescos de Bagre del río Magdalena listo para su venta y preparación.',
                weight: 'Menos de 0.5 kg',
                season: 'Todo el año',
                price: 24000,
                availability: 'En Stock',
            },
            {
                name: 'Bocachico',
                description: 'Pescado de río, de sabor intenso y textura firme, perfecto para asar.',
                image: '/product-bocachico.webp',
                imageAlt: 'Bocachico fresco entero capturado en el río Magdalena, ideal para asar o sudar.',
                weight: 'Menos de 0.5 kg',
                season: 'Todo el año',
                price: 16000,
                availability: 'En Stock',
            },
            {
                name: 'Tilapia',
                description: 'Pescado de río, versátil y delicioso, ideal para freír entera o en filetes.',
                image: '/product-mojarra.webp',
                imageAlt: 'Tilapia fresca de río entera y limpia preparada para consumo.',
                weight: 'Menos de 0.5 kg',
                season: 'Todo el año',
                price: 16000,
                availability: 'En Stock',
            },
        ] as Product[],
    },
    services: {
        badge: '— CÓMO TE ATENDEMOS —',
        title: 'Tres formas de comprar',
        description: '',
        items: [
            {
                icon: 'handshake',
                title: 'Por mayor',
                description: 'Restaurantes y distribuidores. Precios por volumen.',
                theme: {
                    containerBorder: 'border-t-4 border-naranja',
                    containerShadow: '',
                    iconBg: 'bg-transparent',
                    iconColor: 'text-naranja',
                },
            },
            {
                icon: 'shopping_bag',
                title: 'Al detal',
                description: 'Limpio, escamado y empacado. Listo para cocinar.',
                theme: {
                    containerBorder: 'border-t-4 border-naranja',
                    containerShadow: '',
                    iconBg: 'bg-transparent',
                    iconColor: 'text-naranja',
                },
            },
            {
                icon: 'local_shipping',
                title: 'Envíos',
                description: 'Cadena de frío nacional. Domicilio gratis en Magangué.',
                theme: {
                    containerBorder: 'border-t-4 border-naranja',
                    containerShadow: '',
                    iconBg: 'bg-transparent',
                    iconColor: 'text-naranja',
                },
            },
        ] as Service[],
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
        badge: '— VISÍTANOS —',
        title: 'Dónde encontrarnos',
        embedUrl:
            `https://www.google.com/maps/embed/v1/place?key=${environment.googleMapsApiKey}&q=Comercializadora+Neymar+-+Pesquera+y+Distribuci%C3%B3n`,
        directionsUrl:
            'https://www.google.com/maps/dir/?api=1&destination=Comercializadora+Neymar+Magangu%C3%A9+Bol%C3%ADvar',
        placeName: 'Nuestra sede',
        cityRegion: '(vía a Yati), Bolívar',
    },
    testimonials: {
        badge: '— TESTIMONIOS —',
        title: 'Lo que dicen nuestros clientes',
        items: [
            {
                name: 'Restaurante Típico',
                city: 'Magangué, Bolívar',
                text: 'La frescura del pescado es incomparable. Nuestros clientes notan la diferencia.',
                imageUrl: '/testimonial-1.webp',
            },
            {
                name: 'Mercado Central',
                city: 'Cartagena',
                text: 'Entrega rápida y producto de calidad. Cumplidos siempre.',
                imageUrl: '/testimonial-2.webp',
            },
            {
                name: 'Chef Hogar',
                city: 'Barranquilla',
                text: 'Apoyo directo a los pescadores. Es lo que buscábamos.',
                imageUrl: '/testimonial-3.webp',
            },
        ],
    },
    ctaFinal: {
        title: '¿Listo para hacer tu pedido?',
        subtitle: 'Respondemos en minutos por WhatsApp',
        ctaText: 'Escríbenos ahora',
        ctaLink: 'https://wa.me/+573148058632?text=Hola,%20quisiera%20información',
    },
    faq: {
        title: 'Preguntas Frecuentes',
        subtitle: 'FAQ',
        description: '**¿Tienes preguntas?** Aquí en esta sección te ayudamos a resolverlas.',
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
