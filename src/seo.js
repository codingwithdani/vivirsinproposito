/* Datos para buscadores y redes. vite.config.js los escribe en el HTML de cada
   página al compilar, y <Seo> los actualiza al navegar sin recargar. */
export const SITE = 'https://www.malaveautor.com'
const PERSON = `${SITE}/#person`
const WEBSITE = `${SITE}/#website`
const LIVING = `${SITE}/vivir-sin-proposito#book`

const person = {
  '@type': 'Person',
  '@id': PERSON,
  name: 'Carlos A. Aguilera (Malavé)',
  alternateName: ['Malavé', 'Carlos Aguilera Malavé', 'Carlos Alberto Aguilera Malavé'],
  jobTitle: ['Psicólogo', 'Autor', 'Conferencista'],
  description: 'Psicólogo, autor y conferencista venezolano. Autor de Vivir sin Propósito y Gánale al Depredador.',
  url: `${SITE}/`,
  image: `${SITE}/carlos.webp`,
  nationality: { '@type': 'Country', name: 'Venezuela' },
  knowsAbout: ['Psicología organizacional', 'Violencia laboral', 'Acoso laboral', 'Propósito de vida', 'Pensamiento crítico'],
  sameAs: [
    'https://www.instagram.com/malaveautor',
    'https://www.linkedin.com/in/aguileracarlos/',
    'https://malavelico.substack.com/',
  ],
}

const website = {
  '@type': 'WebSite',
  '@id': WEBSITE,
  url: `${SITE}/`,
  name: 'Malavé',
  alternateName: 'Carlos A. Aguilera (Malavé)',
  inLanguage: 'es',
  publisher: { '@id': PERSON },
}

const livingBook = {
  '@type': 'Book',
  '@id': LIVING,
  name: 'Vivir sin Propósito',
  alternativeHeadline: '¿Cómo existir sin la obligación de ser especial?',
  author: { '@id': PERSON },
  url: `${SITE}/vivir-sin-proposito`,
  image: `${SITE}/VivirSinProposito-v2.jpg`,
  inLanguage: 'es',
  genre: ['Filosofía de vida', 'Psicología', 'Desarrollo personal'],
  datePublished: '2025-01-26',
  sameAs: 'https://www.amazon.es/dp/B0DV5G36C6',
  workExample: {
    '@type': 'Book',
    bookFormat: 'https://schema.org/Paperback',
    isbn: '9798304541497',
    numberOfPages: 233,
    inLanguage: 'es',
    datePublished: '2025-01-26',
  },
}

const predatorBook = {
  '@type': 'Book',
  '@id': `${SITE}/#ganale-al-depredador`,
  name: 'Gánale al Depredador',
  alternativeHeadline: 'Vence a maltratadores y acosadores aplicando los principios de los juegos y la naturaleza',
  author: { '@id': PERSON },
  url: `${SITE}/#libros`,
  image: `${SITE}/ganaleAlDepredador-v2.jpg`,
  inLanguage: 'es',
  genre: ['Psicología laboral', 'Autoprotección'],
  datePublished: '2023-04-10',
  sameAs: 'https://www.amazon.es/dp/B0C1Y5MRPK',
}

export const HOME = {
  path: '/',
  url: `${SITE}/`,
  type: 'website',
  title: 'Carlos A. Aguilera (Malavé) | Psicólogo, autor y conferencista',
  description: 'Libros, conferencias y talleres para cuestionar lo que damos por sentado y hacer frente a la violencia en el trabajo. México, presencial y remoto.',
  image: `${SITE}/preview-v4.jpg`,
  imageAlt: 'Malavé. Dibujo de una fila de personas con un globo rojo entre ellas',
  schema: [
    { '@type': 'ProfilePage', '@id': `${SITE}/#page`, url: `${SITE}/`, name: 'Carlos A. Aguilera (Malavé)', inLanguage: 'es', isPartOf: { '@id': WEBSITE }, mainEntity: { '@id': PERSON } },
    person,
    website,
    livingBook,
    predatorBook,
  ],
}

export const LIVING_PAGE = {
  path: '/vivir-sin-proposito',
  url: `${SITE}/vivir-sin-proposito`,
  type: 'book',
  title: 'Vivir sin Propósito, libro de Carlos A. Aguilera (Malavé)',
  description: '¿Y si la presión de tener un propósito es lo que te impide vivir? Un libro de filosofía, psicología y cultura popular contra la obligación de ser especial.',
  image: `${SITE}/preview-vivir-sin-proposito-v2.jpg`,
  imageAlt: 'Portada del libro Vivir sin Propósito, de Carlos A. Aguilera (Malavé)',
  schema: [
    { '@type': 'WebPage', '@id': `${SITE}/vivir-sin-proposito#page`, url: `${SITE}/vivir-sin-proposito`, name: 'Vivir sin Propósito', inLanguage: 'es', isPartOf: { '@id': WEBSITE }, mainEntity: { '@id': LIVING } },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: 'Vivir sin Propósito' },
      ],
    },
    livingBook,
    person,
    website,
  ],
}

/* Sin url: no debe salir en los buscadores. */
export const NOT_FOUND = {
  path: '/404',
  type: 'website',
  title: 'Página no encontrada | Malavé',
  description: 'Esta página no existe.',
  image: HOME.image,
  imageAlt: HOME.imageAlt,
}

export const PAGES = [HOME, LIVING_PAGE]
