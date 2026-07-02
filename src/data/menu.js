import coldBrew from '../assets/cold_brew.png';
import icedLatte from '../assets/iced_latte.png';
import cappuccino from '../assets/cappuccino.png';
import empanadas from '../assets/empanadas.png';
import chocolateCake from '../assets/chocolate_cake.png';
import avocado from '../assets/avocado.png';

export const MENU_CATEGORIES = ['Todo', 'Café', 'Comida', 'Dulces', 'Bebidas Frías'];

export const MENU_ITEMS = [
  // ── Specialty Coffee ──
  {
    id: 1,
    name: 'Orange Cold Brew',
    description: 'Nuestro cold brew de autor, infusionado 18 horas con notas de naranja. Refrescante y profundo.',
    price: 'S/18',
    category: 'Bebidas Frías',
    image: coldBrew,
    tag: 'Firma',
    featured: true,
  },
  {
    id: 2,
    name: 'Iced Latte',
    description: 'Espresso de origen único sobre leche fresca, servido frío. Simple. Perfecto.',
    price: 'S/15',
    category: 'Bebidas Frías',
    image: icedLatte,
    tag: null,
    featured: true,
  },
  {
    id: 3,
    name: 'Cappuccino',
    description: 'Espresso tostado en casa con leche texturizada al vapor. Arte latte incluido con cariño.',
    price: 'S/13',
    category: 'Café',
    image: cappuccino,
    tag: 'Favorito',
    featured: false,
  },
  {
    id: 4,
    name: 'Espresso Doble',
    description: 'Doble shot de nuestros granos de especialidad, tostados semanalmente en casa.',
    price: 'S/10',
    category: 'Café',
    image: null,
    tag: null,
    featured: false,
  },
  {
    id: 5,
    name: 'Flat White',
    description: 'Intenso y aterciopelado. Menos leche, más café — para los que lo saben.',
    price: 'S/14',
    category: 'Café',
    image: null,
    tag: null,
    featured: false,
  },
  {
    id: 6,
    name: 'Café Filtrado',
    description: 'V60 o Chemex, según el origen del día. Pregunte al barista.',
    price: 'S/12',
    category: 'Café',
    image: null,
    tag: 'Temporada',
    featured: false,
  },
  // ── Food ──
  {
    id: 7,
    name: 'Empanadas de la Casa',
    description: 'Masa artesanal, relleno generoso. Hechas cada mañana en nuestra cocina. Disponibles en res, pollo, y espinaca.',
    price: 'S/12 c/u',
    category: 'Comida',
    image: empanadas,
    tag: 'Hecho en casa',
    featured: true,
  },
  {
    id: 8,
    name: 'Tostada de Palta',
    description: 'Pan de masa madre local, palta fresca de Junín, microgreens, tomate cherry, aceite de oliva peruano.',
    price: 'S/22',
    category: 'Comida',
    image: avocado,
    tag: null,
    featured: false,
  },
  {
    id: 9,
    name: 'Bowl de Palta',
    description: 'Palta, huevo pochado, quinoa, vegetales de temporada, aderezo de limón y hierbas.',
    price: 'S/26',
    category: 'Comida',
    image: null,
    tag: null,
    featured: false,
  },
  // ── Sweets ──
  {
    id: 10,
    name: 'Torta de Chocolate',
    description: 'Pastel artesanal en capas, ganache oscura, fudge de cacao. Rico pero equilibrado. La gente vuela de regreso por esto.',
    price: 'S/16',
    category: 'Dulces',
    image: chocolateCake,
    tag: 'Hecho en casa',
    featured: true,
  },
  {
    id: 11,
    name: 'Brownie',
    description: 'Denso, húmedo, con chispas de chocolate. Hecho en casa. Mejor tibio.',
    price: 'S/10',
    category: 'Dulces',
    image: null,
    tag: null,
    featured: false,
  },
  {
    id: 12,
    name: 'Cookie de Avena y Miel',
    description: 'Crujiente por fuera, suave por dentro. Ingredientes locales. Horneadas frescas cada mañana.',
    price: 'S/7',
    category: 'Dulces',
    image: null,
    tag: null,
    featured: false,
  },
];

export const FEATURED_ITEMS = MENU_ITEMS.filter(item => item.featured);
