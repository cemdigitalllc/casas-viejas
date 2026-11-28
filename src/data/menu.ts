// Real menu, copied from the restaurant's printed menus. Prices in lempiras.
// Casas Viejas prices already include 15% tax (as printed on the menu).

export type Item = { n: string; d?: string; p: number };
export type Section = {
  id: string;
  title: string;
  intro?: string;
  photo?: string;
  alt?: string;
  items: Item[];
};

export const casasViejas: Section[] = [
  {
    id: 'desayunos',
    title: 'Desayunos',
    intro: 'Para empezar el día como en casa.',
    photo: '/images/desayuno-jardin.jpg',
    alt: 'Desayuno típico con plátano, frijoles y huevo',
    items: [
      { n: 'Jornalero', d: 'Huevo, frijoles fritos, cuajada, mantequilla, tajadas de plátano maduro, aguacate y tortillas.', p: 170 },
      { n: 'Típico', d: 'Chorizo, huevo, frijoles fritos, cuajada, mantequilla, tajadas de plátano maduro, aguacate y tortillas.', p: 220 },
      { n: 'Catracho', d: 'Chicharrón de carne, huevo, frijoles fritos, cuajada, mantequilla, tajadas de plátano maduro, aguacate y tortillas.', p: 240 },
      { n: 'Casas Viejas', d: 'Carne a la plancha, huevo, frijoles fritos, cuajada, mantequilla, tajadas de plátano maduro, aguacate y tortillas.', p: 340 },
      { n: 'Croissant', d: 'Servido sobre pan ciabatta, queso mozzarella fundido, jamón y huevo.', p: 179.99 },
      { n: 'Emparedado pulled pork', d: 'Servido sobre pan ciabatta, queso mozzarella fundido, suculenta carne pulled pork con papas fritas.', p: 215 },
      { n: 'Panqueques (2)', d: 'Acompañado de margarina y miel.', p: 159.99 },
      { n: 'Baleadas El Jornalero (2)', d: 'Dos baleadas con frijoles, queso, mantequilla y huevo picado.', p: 89.99 },
      { n: 'Baleadas Casas Viejas (2)', d: 'Dos baleadas con frijoles, queso, mantequilla, huevo con chorizo y aguacate.', p: 124.99 },
    ],
  },
  {
    id: 'sopas',
    title: 'Sopas',
    intro: 'Con la tradicional receta de la abuela.',
    photo: '/images/mesa-sopa.jpg',
    alt: 'Sopa de res con arroz y tortillas sobre mantel de cuadros',
    items: [
      { n: 'Sopa de gallina', d: 'Con la tradicional receta de la abuela, acompañada de arroz blanco y tortilla.', p: 299.99 },
      { n: 'Sopa de cardán', d: 'Con la tradicional receta de la abuela, acompañada de arroz blanco y tortilla.', p: 250 },
      { n: 'Sopa de res', d: 'Con la tradicional receta de la abuela, acompañada de arroz blanco y tortilla.', p: 250 },
    ],
  },
  {
    id: 'fuertes',
    title: 'Platos fuertes',
    intro: 'Del horno de barro a la mesa.',
    photo: '/images/plato-tipico.jpg',
    alt: 'Plato típico con carne al horno, plátano y frijoles',
    items: [
      { n: 'Yuca Casas Viejas', d: 'Yuca, chicharrón de carne, repollo, chimol, salsa de la casa y encurtido.', p: 240 },
      { n: 'Carne a la plancha', d: '8 oz. de carne de res a la plancha, frijoles fritos, cuajada, tajadas de plátano verde, chimol, encurtido y tortillas.', p: 350 },
      { n: 'Pollo horneado', d: 'Un cuarto de nuestro tradicional pollo horneado en horno de barro, acompañado de frijoles fritos, cuajada, tajadas de plátano verde, chimol, encurtido y tortillas.', p: 280 },
      { n: 'Deditos de pollo', d: 'Crujientes deditos de pollo empanizados, acompañados de papas fritas.', p: 250 },
      { n: 'Pollo chuco', d: 'Nuestro tradicional cuarto de pollo horneado en horno de barro, acompañado de tajadas de guineo verde, ensalada de repollo, chimol y encurtido.', p: 250 },
      { n: 'Pierna de cerdo', d: '8 oz. de nuestra tradicional pierna de cerdo horneada en horno de barro, acompañada de frijoles fritos, cuajada, aguacate, tajadas de plátano verde, chimol, encurtido y tortillas.', p: 300 },
      { n: 'Pulled pork', d: 'Carne de cerdo desmenuzada, horneada en horno de barro a temperatura baja, con aderezo guajillo y salsa de tamarindo, acompañada con tajadas de plátano verde.', p: 225 },
      { n: 'Chicharrón El Abuelo', d: '8 oz. de chicharrón de carne, acompañado de frijoles fritos, cuajada, aguacate, tajadas de plátano verde, chimol, encurtido y tortillas.', p: 300 },
      { n: 'Ceviche de panceta', d: 'Panceta frita, acompañada de salsa catracha, servido sobre una cama de guacamole y tajadas de plátano verde.', p: 280 },
      { n: 'Enchilada con panceta', d: 'Tortilla de maíz frita, guacamole, panceta, tomate y salsa de la casa.', p: 240 },
      { n: 'Hamburguesa El Abuelo', d: 'Carne de 8 oz, 3 quesos fundidos, tomate, lechuga, cebolla caramelizada y papas fritas.', p: 280 },
    ],
  },
  {
    id: 'mariscos',
    title: 'Mariscos',
    intro: 'Frescos, con casamiento y tajadas.',
    photo: '/images/pescado-frito.jpg',
    alt: 'Pescado frito con tajadas, frijoles y curtido sobre una estufa antigua',
    items: [
      { n: 'Ceviche de camarón', d: 'Camarones pochados, con salsa catracha y jugo de limón, servidos sobre una cama de tajadas de plátano verde.', p: 295 },
      { n: 'Ceviche peruano catracho', d: 'Filete de 8 oz de pescado macerado con jugo de limón, cebolla roja en juliana, leche de tigre y aderezo de rocoto. Acompañado de tajadas de plátano verde.', p: 280 },
      { n: 'Camarón empanizado', d: 'Acompañado de casamiento, encurtido, chimol y tajadas de plátano verde.', p: 350 },
      { n: 'Camarón al ajillo', d: 'Acompañado de casamiento, ensalada y tajadas de plátano verde.', p: 350 },
      { n: 'Filete de pescado a la plancha', d: 'Tierno filete de tilapia a la plancha, acompañado de casamiento y papas fritas.', p: 320 },
      { n: 'Pescado frito', d: 'Acompañado de casamiento, tajadas de plátano verde, chimol y encurtido.', p: 320 },
    ],
  },
  {
    id: 'cafe',
    title: 'Café y postres',
    intro: 'Para cerrar con algo dulce.',
    items: [
      { n: 'Pinol con leche (12 oz)', p: 60 },
      { n: 'Café negro', p: 50 },
      { n: 'Café con leche', p: 75 },
      { n: 'Capuccino', p: 75 },
      { n: 'Capuccino vainilla', p: 75 },
      { n: 'Latte', p: 75 },
      { n: 'Latte vainilla', p: 75 },
      { n: 'Mokaccino', p: 75 },
      { n: 'Chocolate', p: 75 },
      { n: 'Rosquillas en miel', p: 65 },
      { n: 'Arroz con leche', p: 65 },
    ],
  },
];

// Drinks are the same at Casas Viejas and Taco Birria.
export const bebidas = {
  refrescos: { title: 'Refrescos', p: 60, items: ['Jamaica', 'Limonada', 'Chan', 'Horchata', 'Té frío'] },
  gaseosas: { title: 'Gaseosas', p: 50, items: ['Pepsi cola', 'Coca cola', 'Canada dry', '7 up', 'Mirinda naranja', 'Agua'] },
};

// Taco Birria, Los Andes. Tacos, gringas and the rest are priced by protein.
export type ProteinRow = { k: string; p: number };
export type ProteinCard = { id: string; title: string; d: string; rows: ProteinRow[] };

const std = (a: number, b: number): ProteinRow[] => [
  { k: 'Pollo', p: a },
  { k: 'Cerdo', p: a },
  { k: 'Res', p: b },
  { k: 'Mixto', p: b },
];

export const tacoBirria = {
  entradas: [
    { n: 'Fundido de queso', p: 190 },
    { n: 'Fundido mixto', d: 'Queso y chorizo.', p: 230 },
    { n: 'Papa birria', d: 'Acompañado de papas fritas, mozzarella y carne de su elección.', p: 190 },
  ] as Item[],
  cards: [
    { id: 'tacos3', title: 'Tacos de birria, orden de 3', d: 'Acompañados de cilantro, cebolla, sopa birria y aderezo.', rows: std(180, 190) },
    { id: 'tacos4', title: 'Tacos de birria, orden de 4', d: 'Acompañados de cilantro, cebolla, sopa birria y aderezo.', rows: std(220, 230) },
    { id: 'gringas', title: 'Gringas', d: 'Dos tortillas de harina, acompañadas de mozzarella, carne de su elección, cilantro, cebolla y aderezo de la casa.', rows: std(180, 190) },
    { id: 'burritos', title: 'Burritos', d: 'Dos tortillas de harina, acompañadas de rice and beans, carne de su elección, cilantro, cebolla y aderezo de la casa.', rows: std(180, 190) },
    { id: 'nachos', title: 'Nachos', d: 'Acompañados de mozzarella, carne de su elección, cebolla, cilantro, ensalada de rábano, salsa birria, guacamole y aderezo de la casa.', rows: std(220, 230) },
    { id: 'chilaquiles', title: 'Chilaquiles', d: 'Acompañados de mozzarella, carne de su elección, cebolla, cilantro, ensalada de rábano, salsa ranchera, frijoles, mantequilla y aderezo de la casa.', rows: std(230, 250) },
  ] as ProteinCard[],
  especial: { n: 'Tacos al pastor', d: 'Acompañados de chimol, cilantro, cebolla y encurtido.', p: 180 } as Item,
  info: {
    name: 'Taco Birria, Los Andes',
    address: 'Los Andes, 10 calle, 10 ave',
    phone: '9582-1091',
    hours: 'Lunes a domingo, 10:00 AM a 10:00 PM',
    instagram: 'https://www.instagram.com/tacobirria_hn/',
  },
};

export const slug = (n: string) => n.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const money = (n: number) => `L ${n.toFixed(2)}`;
