import { InfoPage } from '../../../core/models/info-page.model';

export const INFO_PAGES_DATA: InfoPage[] = [
  {
    slug: 'politicas-de-privacidad',
    title: 'Políticas de privacidad',
    theme: { background: 'bg-v-azul', text: 'text-white' },
    subtitle: 'Comprometidos con la protección de tus datos comerciales y personales.',
    content: `
      <p>En <strong>Comercializadora NEY MAR</strong>, en cumplimiento de la Ley 1581 de 2012 y demás normas concordantes, nos comprometemos a proteger la privacidad de la información de nuestros clientes, proveedores y contactos comerciales.</p>

      <h2>1. Tratamiento de datos</h2>
      <p>Recopilamos información de contacto (nombre, RUT/NIT, teléfono y dirección) con el fin exclusivo de gestionar los procesos de <strong>compra, venta, facturación y logística de envío</strong> de productos pesqueros. No comercializamos sus datos con terceros.</p>

      <h2>2. Finalidad de la información</h2>
      <div>Los datos registrados son utilizados para:
        <ul>
          <li>Coordinar entregas nacionales y locales a través de nuestra flota de camiones.</li>
          <li>Gestión de cobros y facturación.</li>
          <li>Comunicación directa sobre disponibilidad de productos y precios.</li>
        </ul>
      </div>

      <h2>3. Derechos del titular</h2>
      <p>Usted tiene derecho a conocer, actualizar y rectificar sus datos personales en cualquier momento a través de nuestros canales oficiales de contacto.</p>
    `,
    seo: {
      title: 'Políticas de Privacidad',
      description:
        'Políticas de Privacidad de Comercializadora Neymar. Protegemos tus datos según Ley 1581 de 2012. Conoce nuestras políticas de tratamiento de información personal.',
      keywords:
        'políticas de privacidad, comercializadora neymar, protección de datos, GDPR, ley 1581 de 2012',
      canonical: 'https://comercializadora-neymar.com/info/politicas-de-privacidad/',
      robots: 'index, follow',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Inicio',
            item: 'https://comercializadora-neymar.com/',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Información',
            item: 'https://comercializadora-neymar.com/info/',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Políticas de Privacidad',
            item: 'https://comercializadora-neymar.com/info/politicas-de-privacidad/',
          },
        ],
      },
    },
  },
  {
    slug: 'terminos-y-condiciones',
    title: 'Términos y condiciones',
    /** Texto oscuro: el blanco sobre naranja no llega a 4,5:1 en la bajada. */
    theme: { background: 'bg-v-naranja', text: 'text-v-tinta' },
    subtitle: 'Reglas claras para una relación comercial transparente y eficiente.',
    content: `
      <p>El uso de los servicios de <strong>Comercializadora NEY MAR</strong> implica la aceptación de los siguientes términos:</p>

      <h2>1. Modalidades de venta y pesaje</h2>
      <p>Realizamos ventas al detal (por kg o unidades) y al por mayor (kg, unidades o cavas). El pesaje se realiza en nuestras instalaciones bajo estándares de precisión garantizados.</p>

      <h2>2. Logística de empaque y envío</h2>
      <div>Para garantizar la cadena de frío, utilizamos dos sistemas de empaque:
        <ul>
          <li><strong>Cavas de Icopor:</strong> Son propiedad de la comercializadora, poseen un ID único y son <strong>reutilizables</strong>. El comprador debe devolver la cava en perfecto estado tras la entrega para su siguiente uso.</li>
          <li><strong>Canastillas de Plástico/Cartón:</strong> Son de un solo uso y su costo se incluye en la transacción final sin requerir devolución.</li>
        </ul>
      </div>

      <h2>3. Estructura de precios</h2>
      <p>El valor final de una venta (especialmente en cavas) se calcula mediante la fórmula:
        <br><code>Total = Σ Productos + Gastos Operativos (Hielo, pita, otros) + Flete - Descuentos + Aumentos.</code>
      </p>

      <h2>4. Responsabilidad en el transporte</h2>
      <p>Contamos con camiones propios equipados para el transporte de pescado, asegurando que el producto llegue en óptimas condiciones desde nuestra bodega hasta el punto de entrega acordado.</p>
    `,
    seo: {
      title: 'Términos y Condiciones',
      description:
        'Términos y Condiciones de Comercializadora Neymar. Modalidades de venta, empaque, logística y estructura de precios para productos pesqueros.',
      keywords:
        'términos y condiciones, comercializadora neymar, venta de pescado, logística, envío, cavas, empaque',
      canonical: 'https://comercializadora-neymar.com/info/terminos-y-condiciones/',
      robots: 'index, follow',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Inicio',
            item: 'https://comercializadora-neymar.com/',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Información',
            item: 'https://comercializadora-neymar.com/info/',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Términos y Condiciones',
            item: 'https://comercializadora-neymar.com/info/terminos-y-condiciones/',
          },
        ],
      },
    },
  },
  {
    slug: 'aviso-legal',
    title: 'Aviso legal',
    theme: { background: 'bg-v-rosa', text: 'text-v-tinta' },
    subtitle: 'Información institucional y legal de la empresa.',
    content: `
      <p>En cumplimiento con la normativa vigente, se informa que este sitio web es propiedad de:</p>

      <h2>Datos de la empresa</h2>
      <dl>
        <div><dt>Razón social</dt><dd>Comercializadora NEY MAR</dd></div>
        <div><dt>NIT</dt><dd>1.053.000.737-3</dd></div>
        <div><dt>Sede principal</dt><dd>Avenida la Candelaria, Cra. 3 #20-29, Magangué, vía a Yatí.</dd></div>
        <div><dt>Actividad principal</dt><dd>Comercio al por mayor y menor de pescados y productos conexos.</dd></div>
        <div><dt>Contacto legal</dt><dd>contacto@comercializadora-neymar.com</dd></div>
      </dl>

      <h2>Propiedad intelectual</h2>
      <p>Todo el contenido, diseños y logotipos presentes en este sitio son propiedad de Comercializadora NEY MAR. Queda prohibida su reproducción total o parcial sin autorización expresa de la gerencia.</p>
    `,
    seo: {
      title: 'Aviso Legal',
      description:
        'Aviso Legal de Comercializadora Neymar. NIT 1.053.000.737-3, sede en Magangué, Bolívar. Información institucional y propiedad intelectual.',
      keywords:
        'aviso legal, comercializadora neymar, NIT, razón social, propiedad intelectual, derechos reservados',
      canonical: 'https://comercializadora-neymar.com/info/aviso-legal/',
      robots: 'index, follow',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Inicio',
            item: 'https://comercializadora-neymar.com/',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Información',
            item: 'https://comercializadora-neymar.com/info/',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Aviso Legal',
            item: 'https://comercializadora-neymar.com/info/aviso-legal/',
          },
        ],
      },
    },
  },
];
