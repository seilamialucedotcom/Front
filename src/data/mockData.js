// Datos de simulación para simular una base de datos relacional de minimarket

export const initialUsers = [
  {
    id: 1,
    first_name: "Gonzalo",
    last_name: "Vera",
    email: "gonzalo@vera.digital",
    password_hash: "pbkdf2_sha256_mock_hash_1"
  },
  {
    id: 2,
    first_name: "María",
    last_name: "García",
    email: "maria.garcia@gmail.com",
    password_hash: "pbkdf2_sha256_mock_hash_2"
  }
];

export const initialAdmins = [
  {
    id: 1,
    username: "admin_vera",
    password_hash: "pbkdf2_sha256_mock_admin_1"
  }
];

export const initialCategories = [
  { id: 1, name: "Frutas y Verduras", parent_category_id: null },
  { id: 2, name: "Lácteos y Quesos", parent_category_id: null },
  { id: 3, name: "Panadería y Pastelería", parent_category_id: null },
  { id: 4, name: "Carnes y Aves", parent_category_id: null },
  { id: 5, name: "Bebidas y Licores", parent_category_id: null },
  { id: 6, name: "Cítricos", parent_category_id: 1 },
  { id: 7, name: "Quesos Maduros", parent_category_id: 2 },
  { id: 8, name: "Panes Artesanales", parent_category_id: 3 },
  { id: 9, name: "Vinos y Espumantes", parent_category_id: 5 }
];

export const initialUnitTypes = [
  { id: 1, symbol: "kg" },
  { id: 2, symbol: "und" },
  { id: 3, symbol: "paquete" },
  { id: 4, symbol: "L" }
];

export const initialBrands = [
  { id: 1, name: "Huerto Real" },
  { id: 2, name: "La Pradera" },
  { id: 3, name: "Horno & Leña" },
  { id: 4, name: "Andes Premium" },
  { id: 5, name: "Finca Organics" },
  { id: 6, name: "Vera Selección" }
];

// Simplificación a 3 estados secuenciales
export const initialStatuses = [
  { id: 1, name: "Pendiente" },
  { id: 2, name: "Confirmado" },
  { id: 3, name: "Listo" }
];

export const initialProducts = [
  {
    id: 1,
    name: "Aguacate Hass Premium",
    unit_price: 6.90,
    description: "Aguacate Hass seleccionado en su punto óptimo de madurez, cremoso y perfecto para ensaladas o guacamole.",
    image_url: "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=600&auto=format&fit=crop&q=80",
    category_id: 1,
    brand_id: 1,
    unit_type_id: 1
  },
  {
    id: 2,
    name: "Fresas Orgánicas",
    unit_price: 8.50,
    description: "Fresas dulces cultivadas sin pesticidas químicos, cosechadas al amanecer y empacadas en tina biodegradable.",
    image_url: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=600&auto=format&fit=crop&q=80",
    category_id: 1,
    brand_id: 5,
    unit_type_id: 3
  },
  {
    id: 3,
    name: "Plátano de Seda",
    unit_price: 3.50,
    description: "Plátanos de seda dulces y de gran tamaño, ideales para desayunos o meriendas saludables.",
    image_url: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=600&auto=format&fit=crop&q=80",
    category_id: 1,
    brand_id: 1,
    unit_type_id: 1
  },
  {
    id: 4,
    name: "Tomate Cherry Organico",
    unit_price: 4.80,
    description: "Tomates cherry de sabor intenso y dulce, ideales para ensaladas gourmet, pastas y aperitivos.",
    image_url: "https://images.unsplash.com/photo-1595855759920-86582396756a?w=600&auto=format&fit=crop&q=80",
    category_id: 1,
    brand_id: 5,
    unit_type_id: 3
  },
  {
    id: 5,
    name: "Naranjas de Jugo Huando",
    unit_price: 4.50,
    description: "Naranjas seleccionadas de pulpa muy jugosa, ideales para un desayuno lleno de vitamina C.",
    image_url: "https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?w=600&auto=format&fit=crop&q=80",
    category_id: 6,
    brand_id: 1,
    unit_type_id: 1
  },
  {
    id: 6,
    name: "Leche Fresca Entera",
    unit_price: 4.20,
    description: "Leche entera pasteurizada de vacas de pastoreo libre, envasada en vidrio para preservar su pureza.",
    image_url: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=600&auto=format&fit=crop&q=80",
    category_id: 2,
    brand_id: 2,
    unit_type_id: 4
  },
  {
    id: 7,
    name: "Queso Andino Madurado",
    unit_price: 18.90,
    description: "Queso andino de consistencia semidura elaborado artesanalmente en Cajamarca. Madurado por 3 meses.",
    image_url: "https://images.unsplash.com/photo-1486299267070-83823f5448dd?w=600&auto=format&fit=crop&q=80",
    category_id: 7,
    brand_id: 2,
    unit_type_id: 1
  },
  {
    id: 8,
    name: "Yogurt Griego Natural",
    unit_price: 9.50,
    description: "Yogurt griego natural, espeso, alto en proteínas y sin azúcares añadidos. Excelente con granola y miel.",
    image_url: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&auto=format&fit=crop&q=80",
    category_id: 2,
    brand_id: 2,
    unit_type_id: 2
  },
  {
    id: 9,
    name: "Pan de Masa Madre Rústico",
    unit_price: 12.00,
    description: "Pan elaborado con fermentación lenta de 24 horas y cocido en horno de piedra para una corteza crujiente y miga elástica.",
    image_url: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=600&auto=format&fit=crop&q=80",
    category_id: 8,
    brand_id: 3,
    unit_type_id: 2
  },
  {
    id: 10,
    name: "Croissant de Mantequilla",
    unit_price: 3.50,
    description: "Clásica pieza de bollería francesa, hojaldrada, crujiente y elaborada con 100% mantequilla pura de granja.",
    image_url: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&auto=format&fit=crop&q=80",
    category_id: 3,
    brand_id: 3,
    unit_type_id: 2
  },
  {
    id: 11,
    name: "Baguette Tradicional Francesa",
    unit_price: 2.50,
    description: "Baguette artesanal de corteza dorada y miga alveolada. Horneada fresca varias veces al día.",
    image_url: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&auto=format&fit=crop&q=80",
    category_id: 3,
    brand_id: 3,
    unit_type_id: 2
  },
  {
    id: 12,
    name: "Pechuga de Pollo de Pastoreo",
    unit_price: 22.50,
    description: "Filete de pechuga de pollo criado libre de hormonas, alimentado con granos naturales, jugoso y fresco.",
    image_url: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=600&auto=format&fit=crop&q=80",
    category_id: 4,
    brand_id: 4,
    unit_type_id: 1
  },
  {
    id: 13,
    name: "Bife Ancho de Res Premium",
    unit_price: 45.00,
    description: "Corte premium de res con marmoleado ideal que garantiza suavidad, jugosidad y un sabor excepcional a la parrilla.",
    image_url: "https://images.unsplash.com/photo-1603048588665-791ca8aea617?w=600&auto=format&fit=crop&q=80",
    category_id: 4,
    brand_id: 4,
    unit_type_id: 1
  },
  {
    id: 14,
    name: "Jugo de Naranja Exprimido",
    unit_price: 8.90,
    description: "Jugo 100% natural de naranjas frescas seleccionadas. Exprimido en frío y sin preservantes ni agua añadida.",
    image_url: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=600&auto=format&fit=crop&q=80",
    category_id: 5,
    brand_id: 5,
    unit_type_id: 4
  },
  {
    id: 15,
    name: "Cabernet Sauvignon Reserva",
    unit_price: 38.00,
    description: "Vino tinto reserva de notas a frutos rojos maduros, especias y madera de roble francés. Perfecto maridaje para carnes rojas.",
    image_url: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=600&auto=format&fit=crop&q=80",
    category_id: 9,
    brand_id: 6,
    unit_type_id: 2
  }
];

export const initialInstitutionalInfo = {
  name: "Mercado Verde",
  tagline: "Frescura local y calidad premium en la puerta de tu hogar",
  logoText: "Mercado Verde",
  history: "Fundado en 2023 por **apasionados de la alimentación saludable** y la agricultura sostenible. Nacimos con la visión de conectar a los mejores productores locales directamente con tu mesa, eliminando intermediarios innecesarios y garantizando *precios justos* para todos.",
  aboutTitle: "Quiénes Somos",
  aboutPhoto: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&auto=format&fit=crop&q=80",
  objectives: [
    "Ofrecer alimentos 100% frescos y seleccionados diariamente.",
    "Apoyar a los agricultores y artesanos de nuestra región.",
    "Promover el consumo consciente con empaques biodegradables y reducción de huella de carbono.",
    "Brindar una experiencia digital intuitiva, rápida y confiable."
  ],
  trustBadges: [
    { title: "Frescura Garantizada", description: "Cosechado del día y entregado bajo estricta cadena de frío." },
    { title: "Empaques Eco-friendly", description: "Usamos bolsas de papel reciclado y bandejas de caña de azúcar." },
    { title: "Apoyo Local", description: "Más del 85% de nuestros productos provienen de cooperativas locales." }
  ],
  welcomeBanner: {
    title: "El Mercado Fresco en tu Hogar",
    subtitle: "Selección artesanal de frutas, verduras y delicias gourmet directo de productores locales.",
    ctaText: "Ver catálogo completo",
    backgroundImage: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=1600&auto=format&fit=crop&q=80"
  },
  contact: {
    phone: "+51 987 654 321",
    email: "hola@mercadoverde.com",
    address: "Av. Camino Real 450, San Isidro, Lima",
    hours: "Lunes a Domingo: 7:00 AM - 10:00 PM"
  },
  branches: [
    "Miraflores - Av. Larco 780",
    "San Isidro - Av. Camino Real 450",
    "Surco - Av. Primavera 1220",
    "La Molina - Av. Raúl Ferrero 1500"
  ]
};
