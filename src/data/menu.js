import coldBrew from '../assets/cold_brew.png';
import icedLatte from '../assets/iced_latte.png';
import cappuccino from '../assets/cappuccino.png';
import empanadas from '../assets/empanadas.png';
import chocolateCake from '../assets/chocolate_cake.png';
import avocado from '../assets/avocado.png';

// ── Legacy exports (used by scene components) ──────────────────
export const MENU_CATEGORIES = ['Todo', 'Café', 'Comida', 'Dulces', 'Bebidas Frías'];

export const MENU_ITEMS = [
  { id: 1, name: 'Orange Cold Brew', description: 'Nuestro cold brew de autor, infusionado 18 horas con notas de naranja. Refrescante y profundo.', price: 'S/18', category: 'Bebidas Frías', image: coldBrew, tag: 'Firma', featured: true },
  { id: 2, name: 'Iced Latte', description: 'Espresso de origen único sobre leche fresca, servido frío. Simple. Perfecto.', price: 'S/15', category: 'Bebidas Frías', image: icedLatte, tag: null, featured: true },
  { id: 3, name: 'Cappuccino', description: 'Espresso tostado en casa con leche texturizada al vapor. Arte latte incluido con cariño.', price: 'S/13', category: 'Café', image: cappuccino, tag: 'Favorito', featured: false },
  { id: 4, name: 'Espresso Doble', description: 'Doble shot de nuestros granos de especialidad, tostados semanalmente en casa.', price: 'S/10', category: 'Café', image: null, tag: null, featured: false },
  { id: 5, name: 'Flat White', description: 'Intenso y aterciopelado. Menos leche, más café — para los que lo saben.', price: 'S/14', category: 'Café', image: null, tag: null, featured: false },
  { id: 6, name: 'Café Filtrado', description: 'V60 o Chemex, según el origen del día. Pregunte al barista.', price: 'S/12', category: 'Café', image: null, tag: 'Temporada', featured: false },
  { id: 7, name: 'Empanadas de la Casa', description: 'Masa artesanal, relleno generoso. Hechas cada mañana en nuestra cocina. Disponibles en res, pollo, y espinaca.', price: 'S/12 c/u', category: 'Comida', image: empanadas, tag: 'Hecho en casa', featured: true },
  { id: 8, name: 'Tostada de Palta', description: 'Pan de masa madre local, palta fresca de Junín, microgreens, tomate cherry, aceite de oliva peruano.', price: 'S/22', category: 'Comida', image: avocado, tag: null, featured: false },
  { id: 9, name: 'Bowl de Palta', description: 'Palta, huevo pochado, quinoa, vegetales de temporada, aderezo de limón y hierbas.', price: 'S/26', category: 'Comida', image: null, tag: null, featured: false },
  { id: 10, name: 'Torta de Chocolate', description: 'Pastel artesanal en capas, ganache oscura, fudge de cacao. Rico pero equilibrado. La gente vuela de regreso por esto.', price: 'S/16', category: 'Dulces', image: chocolateCake, tag: 'Hecho en casa', featured: true },
  { id: 11, name: 'Brownie', description: 'Denso, húmedo, con chispas de chocolate. Hecho en casa. Mejor tibio.', price: 'S/10', category: 'Dulces', image: null, tag: null, featured: false },
  { id: 12, name: 'Cookie de Avena y Miel', description: 'Crujiente por fuera, suave por dentro. Ingredientes locales. Horneadas frescas cada mañana.', price: 'S/7', category: 'Dulces', image: null, tag: null, featured: false },
];

export const FEATURED_ITEMS = MENU_ITEMS.filter(item => item.featured);

// ── Full menu by category (from physical menu) ─────────────────
export const FULL_MENU = [
  {
    id: 'cafe-caliente',
    category: 'Café Caliente',
    icon: '☕',
    columns: 2,
    items: [
      { name: 'Espresso',    price: 'S/ 7.00',  description: null },
      { name: 'Americano',   price: 'S/ 8.00',  description: null },
      { name: 'Cortado',     price: 'S/ 8.00',  description: null },
      { name: 'Cappuccino',  price: 'S/ 10.00', description: null },
      { name: 'Mocaccino',   price: 'S/ 12.00', description: null },
      { name: 'Latte',       price: 'S/ 12.00', description: null },
    ],
    addons: [
      { label: 'Leche vegetal', price: '+S/3.00' },
    ],
  },
  {
    id: 'cafe-helado',
    category: 'Café Helado',
    icon: '🧊',
    columns: 2,
    items: [
      { name: 'Orange Cold Brew',   price: 'S/ 16.00', description: null },
      { name: 'Cold Brew',          price: 'S/ 15.00', description: null },
      { name: 'Caramel Frappé',     price: 'S/ 20.00', description: null },
      { name: 'Frappé La Colibrí',  price: 'S/ 17.00', description: null },
      { name: 'Iced Latte',         price: 'S/ 13.00', description: null },
      { name: 'Affogato',           price: 'S/ 17.00', description: 'espresso y helado' },
    ],
    funFact: '¿Sabías que...? El Cold brew es un método de extracción de café en frío que tarda 24 horas. El resultado destaca los sabores dulces y ácidos del café con un extra de cafeína.',
  },
  {
    id: 'bebidas-calientes',
    category: 'Bebidas Calientes sin Café',
    icon: '🍫',
    columns: 2,
    items: [
      { name: 'Chocolate Caliente', price: 'S/ 14.00', description: null },
      { name: 'Choco Golden Milk',  price: 'S/ 15.00', description: null },
    ],
  },
  {
    id: 'bebidas-frias',
    category: 'Bebidas Refrescantes y Batidos',
    icon: '🥤',
    columns: 2,
    items: [
      { name: 'Choco Banana Shake', price: 'S/ 16.00', description: 'Plátano, cacao y leche' },
      { name: 'Shrub Tropical',     price: 'S/ 16.00', description: 'Piña, manzana, membrillo, miel y agua gasificada' },
      { name: 'Jamaica Love',       price: 'S/ 16.00', description: 'Naranja y Jamaica aromatizada con especias' },
      { name: 'Violet Fizz',        price: 'S/ 16.00', description: 'Infusión gasificada de Jamaica, frambuesa, hierba Luisa' },
      { name: 'Jugo de Naranja',    price: 'S/ 10.00', description: null },
      { name: 'Kombucha Qambu',     price: 'S/ 13.00', description: 'Sabores: Fresa de los Andes, Maracumango o Coca Ancestral' },
    ],
  },
  {
    id: 'infusiones',
    category: 'Infusiones',
    icon: '🌿',
    columns: 2,
    items: [
      { name: 'Armonía Herbal',   price: 'S/ 12.00', description: 'Toronjil, Jamaica, Fresa y Cedrón.' },
      { name: 'Jardín Relajante', price: 'S/ 12.00', description: 'Anís, Manzanilla, Cedrón y Lavanda.' },
      { name: 'Baya Celestial',   price: 'S/ 12.00', description: 'Frambuesa, Hierba Luisa, Jamaica, Flor guisante de mariposa.' },
      { name: 'Brisa de Otoño',   price: 'S/ 12.00', description: 'Hierba Luisa, Cedrón, Naranja y Rosa Blanca.' },
    ],
  },
  {
    id: 'panaderia',
    category: 'De la Panadería',
    icon: '🥐',
    columns: 1,
    items: [
      { name: 'Cake de Oliva',        price: 'S/ 22.00', description: 'Delicioso queque salado: con aceitunas verdes, jamón inglés y queso parmesano. Aromatizado con vino blanco.' },
      { name: 'Grilled Cheese',       price: 'S/ 22.00', description: 'Sandwich de tres variedades de queso, dorado a la plancha. Acompañado con una refrescante ensalada capresse.', addon: 'Adicional de Jamón Inglés: +S/2.00' },
      { name: 'Tostón de Palta',      price: 'S/ 22.00', description: 'Tostadas de pan de masa madre huntadas con tomate fresco rallado, aceite de oliva y alcaparras. Coronada con brotes y la palta más cremosa.' },
      { name: 'Focaccia de la Colibrí', price: 'S/ 22.00', description: 'Clásico pan italiano esponjoso y aromático, relleno de tomate fresco rallado, queso andino añejo y arúgula fresca.', addon: 'Adicional de Jamón Inglés: +S/2.00' },
      { name: 'Croissant Oasis',      price: 'S/ 20.00', description: 'Croissant relleno de queso andino añejo, jamón inglés crocante y cebollas caramelizadas.' },
      { name: 'Quiche Colibrí',       price: 'S/ 20.00', description: 'Deliciosa tarta horneada, rellena con una mezcla cremosa de huevos batidos, queso, tocino y espinaca.' },
      { name: 'Croissant Mixto',      price: 'S/ 16.00', description: 'Croissant relleno de queso andino añejo y jamón inglés crocante.' },
    ],
  },
  {
    id: 'empanadas',
    category: 'Empanadas',
    icon: '🥟',
    columns: 1,
    items: [
      { name: 'Empanada Capresse',      price: 'S/ 12.50', description: 'Rellena de tomate, albahaca y queso Mozzarella.' },
      { name: 'Empanada de Aceituna',   price: 'S/ 12.50', description: 'Rellena generosamente con aceituna Botija y queso Paria.' },
      { name: 'Empanada Carne de Soya', price: 'S/ 12.50', description: 'Rellena de carne de soya en un riquísimo aderezo criollo de ají amarillo.' },
    ],
  },
  {
    id: 'bolleria',
    category: 'Bollería',
    icon: '🥖',
    columns: 1,
    items: [
      { name: 'Croissant Almendrado', price: 'S/ 14.00', description: 'Croissant relleno y cubierto con una rica crema de almendras y espolvoreado con almendras laminadas y azúcar glas.' },
      { name: 'Pain au Chocolat',     price: 'S/ 12.00', description: 'Delicioso bollo de masa hojaldre relleno con barras de chocolate al 70%. Crujiente por fuera con un corazón de chocolate fundido por dentro.' },
      { name: 'Croissant',            price: 'S/ 9.00',  description: 'Crocante masa hojaldrada, con todo el sabor de la más rica mantequilla cajamarquina.' },
    ],
  },
  {
    id: 'postres',
    category: 'Postres',
    icon: '🎂',
    columns: 1,
    items: [
      { name: 'Brownie de la Casa',     price: 'S/ 20.00', description: 'Esponjoso brownie de chocolate acompañado por helado de cereza o crema americana.' },
      { name: 'Kujen',                  price: 'S/ 18.00', description: 'Postre de origen chileno y tradición alemana. Arándanos en crema crumble sobre un esponjoso y húmedo keke de vainilla.' },
      { name: 'Torta de Chocolate',     price: 'S/ 18.00', description: 'Deliciosa torta de chocolate, húmeda y esponjosa. Rellena con fudge y manjar blanco. El balance perfecto de dulzura para engreír a tu paladar.' },
      { name: 'Cheesecake de Mango',    price: 'S/ 18.00', description: 'Clásico cheesecake cubierto con el más delicioso dulce de mango.' },
      { name: 'Delicia de Arándanos',   price: 'S/ 17.00', description: 'Suave y delicado bizcocho con arándanos frescos, coronado con yogurt griego y mermelada de frutos rojos.' },
      { name: 'Brownie Almendrado',     price: 'S/ 14.00', description: 'Esponjoso brownie de chocolate relleno con caramelo salado y cubierto por almendras caramelizadas.' },
      { name: 'Carrot Cake',            price: 'S/ 13.00', description: 'Delicado pastel de zanahoria hecho con harina de almendras y trigo. Coronado con yogurt griego.' },
      { name: 'Galletas Nueva York',    price: 'S/ 13.00', description: 'Pídela en sus dos versiones: chocolate rellena de manjar de olla, y red velvet rellena del más delicioso frosting.' },
      { name: 'Banana Bread',           price: 'S/ 12.00', description: 'Budín de banana relleno con chispas de chocolate al 70%. Una delicia vegana para disfrutar sin culpas.' },
      { name: "Galletas Q'inti",        price: 'S/ 11.00', description: 'Deliciosa galleta sablé especiada con cardamomo de Villa Rica y rellena con un toque fresco de limón.' },
      { name: 'Choco Cup Vegano',       price: 'S/ 7.00',  description: 'Copitas de avena rellenas de mantequilla de almendras o chocolate. Ambas cubiertas con chocolate orgánico al 80%.' },
    ],
  },
];
