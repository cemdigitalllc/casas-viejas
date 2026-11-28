// Areas of the restaurant. Photos live in public/images/salones/<folder>/NN.webp.
// To add more photos to an area: drop NN.webp in its folder and list it below.

export type AreaPhoto = { src: string; alt: string };
export type Area = {
  id: string;
  name: string;
  type: 'climatizada' | 'aire-libre';
  pending?: boolean;
  photos: AreaPhoto[];
};

const p = (folder: string, n: number, alt: string): AreaPhoto => ({
  src: `/images/salones/${folder}/${String(n).padStart(2, '0')}.webp`,
  alt,
});

export const areas: Area[] = [
  {
    id: 'principal',
    name: 'Principal Casas Viejas',
    type: 'climatizada',
    photos: [
      p('principal', 1, 'Letrero de Casas Viejas iluminado entre plantas, sobre una mesa de madera'),
      p('principal', 2, 'Vista del área Principal con piso de cuadros y mesas de madera'),
      p('principal', 3, 'Rincón con antigüedades, sombrero, estufa de leña y sillón de montar'),
      p('principal', 4, 'Mesa de madera bajo el letrero de Casas Viejas'),
    ],
  },
  {
    id: 'segundo-principal',
    name: 'El Abuelo',
    type: 'climatizada',
    photos: [
      p('segundo-principal', 1, 'Mesas y lámparas de palma con cuadros en la pared'),
      p('segundo-principal', 2, 'Vista amplia del área con mesas largas y pintura de charro'),
      p('segundo-principal', 3, 'Pared con cuadros y lámparas de palma sobre una mesa de madera'),
      p('segundo-principal', 4, 'Pintura colorida junto a la puerta de madera'),
    ],
  },
  {
    id: 'la-abuela',
    name: 'La Abuela',
    type: 'climatizada',
    photos: [
      p('la-abuela', 1, 'Área La Abuela con techo de madera, cortinas de cuadros y mesas'),
      p('la-abuela', 2, 'Mesas largas con pared de plantas y techo de madera'),
      p('la-abuela', 3, 'Mesa de madera junto a un muro de plantas y flores de Pascua'),
      p('la-abuela', 4, 'Estante de ladrillo con cuadro y detalles rojos'),
    ],
  },
  {
    id: 'las-acacias',
    name: 'Las Acacias',
    type: 'climatizada',
    photos: [
      p('las-acacias', 1, 'Sala luminosa con sillas de madera y arreglo de plantas'),
      p('las-acacias', 2, 'Mesa larga con mantel claro, platos y guirnalda de hojas'),
      p('las-acacias', 3, 'Vista de la sala con lámparas y mesa dispuesta'),
      p('las-acacias', 4, 'Fondo de cortina con plantas colgantes y mesa decorada'),
    ],
  },
  {
    id: 'las-hamacas',
    name: 'Las Hamacas',
    type: 'aire-libre',
    photos: [
      p('las-hamacas', 1, 'Área Las Hamacas con techo cubierto de plantas y mesas de madera'),
      p('las-hamacas', 2, 'Mesa de madera junto a lámpara de mimbre y plantas'),
      p('las-hamacas', 3, 'Rincón con luces, plantas y una bicicleta antigua'),
      p('las-hamacas', 4, 'Letrero de madera de Las Hamacas'),
    ],
  },
  {
    id: 'el-corredor',
    name: 'El Corredor',
    type: 'aire-libre',
    photos: [
      p('el-corredor', 1, 'El Corredor con techo de plantas, lámparas de mimbre y mesas de madera'),
      p('el-corredor', 2, 'Lámparas de mimbre entre plantas y luces junto a una pintura colorida'),
      p('el-corredor', 3, 'Jarrón de barro sobre piedra, con plantas y luces de fondo'),
      p('el-corredor', 4, 'Rincón con jarrón de barro, pintura y mesas bajo el techo de plantas'),
    ],
  },
];

export const climatizadas = areas.filter((a) => a.type === 'climatizada');
export const aireLibre = areas.filter((a) => a.type === 'aire-libre');

// Photos used by the area question in the Navidad form.
export const areaCovers = {
  climatizada: '/images/salones/segundo-principal/02.webp',
  'aire-libre': '/images/salones/las-hamacas/01.webp',
};
