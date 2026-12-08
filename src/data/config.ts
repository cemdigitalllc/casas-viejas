// Everything the owner may want to edit lives in this file.
// ALL PRICES BELOW ARE PLACEHOLDERS until the real prices are provided.

export const business = {
  name: 'Casas Viejas',
  tagline: 'Carnes al horno de barro, mariscos, desayunos típicos y cenas para celebrar',
  // Phone listed on the restaurant's Facebook and Instagram. Confirm it is a WhatsApp number.
  whatsapp: '50487997975',
  phoneDisplay: '8799-7975',
  // Make.com webhook that receives a copy of each Navidad request (email + Google Sheets).
  leadsWebhook: 'https://hook.us2.make.com/79plfd5901xtzvla6xk2dhybttvbn3vr',
  // Email printed on the restaurant's own menu.
  email: 'comidascasasviejas@yahoo.es',
  // Bank details for paying the 50% reservation (or the full amount) up front.
  bank: {
    bank: 'BAC',
    accountType: 'Cuenta de Cheques',
    accountNumber: '730295521',
    accountName: 'Operadora Nacional S. de R.L. de C.V.',
  },
  address: '10 Calle, 10 Avenida NO, Barrio Los Andes, San Pedro Sula',
  hours: 'Lunes a domingo, 7:00 AM a 10:00 PM',
  mapsUrl:
    'https://www.google.com/maps/place/Restaurante+Casas+Viejas/@15.5143165,-88.0290099,17z',
  facebook: 'https://www.facebook.com/RestauranteCasasViejas',
  instagram: 'https://www.instagram.com/casasviejas_504/',
  tiktok: 'https://www.tiktok.com/@casasviejas_504',
};

export const rules = {
  currency: 'L',
  minGuests: 4,
  maxGuests: 60, // capacity of the salon
  privateMinGuests: 20, // the private salon is only offered from this many guests
  // Closed every year on these days (month-day). Everything else is open, with minLeadDays notice.
  closedDays: ['12-24', '12-25', '12-31', '01-01'],
  // Fully booked dates (year-month-day, one-off). They show a "Lleno" stamp in the calendar.
  fullDates: ['2026-12-12'],
  includedHours: 3,
  // Kids menu price per child (replaces the adult plate for that child).
  kidsPrice: 320 as number | null,
  taxRate: 0.15, // ISV. Set to 0 if prices already include tax.
  taxLabel: 'ISV 15%',
  showTax: true,
  serviceRate: 0.1, // Service charge. Set to 0 to hide it.
  serviceLabel: 'Servicio 10%',
  showService: true,
  // Group discounts are off. To add one: { minGuests: 30, rate: 0.05 } (applies to the food total).
  discounts: [] as { minGuests: number; rate: number }[],
  minLeadDays: 2, // 48 hours notice: the day after tomorrow is the earliest date; every request is reviewed and confirmed by the restaurant
  depositRate: 0.5, // share of the total needed to reserve
};

export type Option = { id: string; label: string; desc?: string; price: number };
export type Category = {
  id: string;
  title: string;
  hint: string;
  max: number; // how many the guest may choose
  required?: boolean;
  options: Option[];
};

// Prices are per adult. Prices do not include ISV and service.
export const categories: Category[] = [
  {
    id: 'plato',
    title: 'Plato fuerte',
    hint: 'Elija 1',
    max: 1,
    required: true,
    options: [
      { id: 'cazadora', label: 'Pollo a la cazadora', desc: 'Incluye: arroz jardinero, puré de papas, ensalada verde, panecillo, postre y refresco refil.', price: 420 },
      { id: 'vino-tinto', label: 'Cerdo al vino tinto', desc: 'Incluye: arroz jardinero, puré de papas, ensalada verde, panecillo, postre y refresco refil.', price: 420 },
      { id: 'pollo-cerdo', label: 'Pollo y cerdo horneado', desc: 'Incluye: arroz con almendras, puré de papas, ensalada griega, panecillo, postres y refresco refil.', price: 490 },
      { id: 'ciruelas', label: 'Cerdo en salsa de ciruelas', desc: 'Incluye: arroz con almendras, ensalada navideña, vegetales al vapor, panecillo, postre y refresco refil.', price: 440 },
    ],
  },
  {
    id: 'postre',
    title: 'Postre',
    hint: 'Elija 1. Va incluido en el plato',
    max: 1,
    required: true,
    options: [
      { id: 'rosquilla', label: 'Rosquilla en miel', price: 0 },
      { id: 'tres-leches', label: 'Tres leches', price: 0 },
      { id: 'flan', label: 'Flan de vainilla', price: 0 },
    ],
  },
];

export type Addon =
  | { id: string; label: string; desc?: string; kind: 'flat'; price: number; minGuests?: number }
  | { id: string; label: string; desc?: string; kind: 'unit'; price: number; unit: string; max: number };

export const areas = [
  { v: 'Área climatizada', i: 'snowflake' },
  { v: 'Ambiente natural', i: 'tree' },
];

export const addons: Addon[] = [
  { id: 'hora', label: 'Hora extra', desc: 'Su evento incluye 3 horas. Cada hora adicional:', kind: 'unit', price: 1000, unit: 'hora', max: 4 },
];

export type Faq = { q: string; a: string; href?: string; cta?: string };

export const faqs: Faq[] = [
  { q: '¿Cuál es el horario?', a: 'Casas Viejas abre todos los días de 7:00 AM a 10:00 PM. Taco Birria, en el mismo local, abre todos los días de 10:00 AM a 10:00 PM.' },
  {
    q: '¿Dónde están ubicados?',
    a: `Estamos en ${business.address}. En la sección Visítenos encuentra el botón para llegar con su mapa.`,
  },
  {
    q: '¿Qué hay en el menú?',
    a: 'Desayunos, sopas, platos fuertes al horno de barro, mariscos, café y postres. En la página de menú está todo con su precio.',
    href: '/menu',
    cta: 'Ver el menú',
  },
  { q: '¿Los precios incluyen impuesto?', a: 'Sí. Los precios del menú de Casas Viejas incluyen el 15% de impuesto.' },
  {
    q: '¿Sirven desayunos?',
    a: 'Sí. Tenemos el Jornalero, el Típico, el Catracho, el Casas Viejas, baleadas, panqueques y más, desde L 89.99.',
    href: '/menu#desayunos',
    cta: 'Ver los desayunos',
  },
  {
    q: '¿Qué es Taco Birria?',
    a: 'Es nuestro restaurante hermano, en el mismo local. Sirve tacos de birria, gringas, burritos, nachos y más.',
    href: '/menu#birria',
    cta: 'Ver el menú de Taco Birria',
  },
  {
    q: '¿Puedo reservar una mesa?',
    a: `Sí. Escríbanos por WhatsApp al ${business.phoneDisplay} con la fecha, la hora y el número de personas.`,
  },
  {
    q: '¿Cómo funcionan las cenas de Navidad?',
    a: 'Usted elige uno de 4 platos, desde L 420 por adulto más impuesto y servicio. Incluyen postre, refresco refil y 3 horas de evento. Para reservar se requiere el 50% del total. Estamos cerrados el 24, 25 y 31 de diciembre y el 1 de enero.',
    href: '/navidad',
    cta: 'Armar mi cena de Navidad',
  },
  {
    q: '¿Atienden grupos y eventos?',
    a: 'Sí. Las cenas de Navidad son para grupos de 4 a 60 personas. Para otros eventos, escríbanos por WhatsApp y le ayudamos.',
  },
  {
    q: '¿Venden comida para llevar?',
    a: 'Consúltenos por WhatsApp para pedidos para llevar.',
  },
];
