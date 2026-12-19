export interface Apartment {
  id: number;
  title: string;
  address: string;
  metro: string;
  price: number;
  rooms: number;
  area: number;
  floor: number;
  totalFloors: number;
  guests: number;
  description: string;
  features: string[];
  images: string[];
  rating: number;
  reviews: number;
  available: boolean;
  type: 'studio' | '1room' | '2rooms' | '3rooms';
}

export const apartments: Apartment[] = [
  {
    id: 1,
    title: "Уютная студия на Невском",
    address: "Невский проспект, 88",
    metro: "Маяковская",
    price: 4500,
    rooms: 1,
    area: 32,
    floor: 4,
    totalFloors: 6,
    guests: 2,
    description: "Стильная студия в самом сердце Петербурга. Современный ремонт, полностью оборудованная кухня, быстрый Wi-Fi. В шаговой доступности главные достопримечательности города.",
    features: ["Wi-Fi", "Кондиционер", "Стиральная машина", "Посудомоечная машина", "Телевизор", "Фен", "Утюг"],
    images: ["https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800", "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800", "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800"],
    rating: 4.9,
    reviews: 127,
    available: true,
    type: 'studio'
  },
  {
    id: 2,
    title: "Просторная двушка у Эрмитажа",
    address: "Большая Морская ул., 15",
    metro: "Адмиралтейская",
    price: 7500,
    rooms: 2,
    area: 58,
    floor: 3,
    totalFloors: 5,
    guests: 4,
    description: "Элегантная двухкомнатная квартира с видом на исторический центр. Идеально для семьи или компании друзей. Рядом Эрмитаж, Исаакиевский собор, Дворцовая площадь.",
    features: ["Wi-Fi", "Кондиционер", "Стиральная машина", "Посудомоечная машина", "Телевизор", "Балкон", "Парковка"],
    images: ["https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800", "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=800", "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800"],
    rating: 4.8,
    reviews: 89,
    available: true,
    type: '2rooms'
  },
  {
    id: 3,
    title: "Лофт на Петроградке",
    address: "ул. Кронверкская, 23",
    metro: "Петроградская",
    price: 5800,
    rooms: 1,
    area: 45,
    floor: 2,
    totalFloors: 4,
    guests: 3,
    description: "Модный лофт в историческом районе. Высокие потолки, кирпичные стены, дизайнерская мебель. Рядом Петропавловская крепость и Зоологический музей.",
    features: ["Wi-Fi", "Кондиционер", "Стиральная машина", "Телевизор", "Проектор", "Кухня-гостиная"],
    images: ["https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800", "https://images.unsplash.com/photo-1536376072761-5110c0756775?w=800", "https://images.unsplash.com/photo-1560185008-b033183b4c96?w=800"],
    rating: 4.7,
    reviews: 64,
    available: true,
    type: '1room'
  },
  {
    id: 4,
    title: "Классика у Московского вокзала",
    address: "ул. Некрасова, 9",
    metro: "Площадь Восстания",
    price: 4200,
    rooms: 1,
    area: 38,
    floor: 5,
    totalFloors: 7,
    guests: 2,
    description: "Удобная однокомнатная квартира рядом с Московским вокзалом. Отличная транспортная доступность, множество кафе и ресторанов поблизости.",
    features: ["Wi-Fi", "Кондиционер", "Стиральная машина", "Телевизор", "Фен", "Утюг"],
    images: ["https://images.unsplash.com/photo-1560185009-5bf9f2849488?w=800", "https://images.unsplash.com/photo-1560440021-33f9b8672966?w=800", "https://images.unsplash.com/photo-1585412727339-54e4bae3bbf9?w=800"],
    rating: 4.6,
    reviews: 156,
    available: true,
    type: '1room'
  },
  {
    id: 5,
    title: "Пентхаус с видом на Неву",
    address: "Набережная реки Мойки, 42",
    metro: "Невский проспект",
    price: 15000,
    rooms: 3,
    area: 95,
    floor: 7,
    totalFloors: 7,
    guests: 6,
    description: "Роскошный пентхаус с панорамным видом на Неву и исторический центр. Терраса, джакузи, премиальная отделка. Для тех, кто ценит комфорт и роскошь.",
    features: ["Wi-Fi", "Кондиционер", "Стиральная машина", "Посудомоечная машина", "Телевизор", "Терраса", "Джакузи", "Парковка", "Консьерж"],
    images: ["https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800", "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800", "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800"],
    rating: 5.0,
    reviews: 34,
    available: true,
    type: '3rooms'
  },
  {
    id: 6,
    title: "Скандинавская квартира на Васильевском",
    address: "7-я линия В.О., 34",
    metro: "Василеостровская",
    price: 5200,
    rooms: 2,
    area: 52,
    floor: 3,
    totalFloors: 5,
    guests: 4,
    description: "Светлая квартира в скандинавском стиле. Минималистичный дизайн, натуральные материалы, уютная атмосфера. Рядом Стрелка Васильевского острова.",
    features: ["Wi-Fi", "Кондиционер", "Стиральная машина", "Телевизор", "Балкон", "Детская кроватка"],
    images: ["https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800", "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=800", "https://images.unsplash.com/photo-1560185007-c5ca9d2c014d?w=800"],
    rating: 4.8,
    reviews: 78,
    available: true,
    type: '2rooms'
  },
  {
    id: 7,
    title: "Арт-квартира на Пушкинской",
    address: "ул. Пушкинская, 12",
    metro: "Владимирская",
    price: 4800,
    rooms: 1,
    area: 40,
    floor: 4,
    totalFloors: 6,
    guests: 2,
    description: "Творческая квартира с авторским дизайном. Яркие акценты, картины местных художников, уникальная атмосфера. В центре культурной жизни города.",
    features: ["Wi-Fi", "Кондиционер", "Стиральная машина", "Телевизор", "Рабочее место", "Кофемашина"],
    images: ["https://images.unsplash.com/photo-1560185127-6ed189bf02f4?w=800", "https://images.unsplash.com/photo-1560185008-b033183b4c96?w=800", "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800"],
    rating: 4.7,
    reviews: 92,
    available: true,
    type: '1room'
  },
  {
    id: 8,
    title: "Семейная трёшка у Парка Победы",
    address: "Московский пр., 152",
    metro: "Парк Победы",
    price: 8500,
    rooms: 3,
    area: 78,
    floor: 6,
    totalFloors: 9,
    guests: 5,
    description: "Просторная трёхкомнатная квартира для большой семьи. Два санузла, оборудованная кухня, детский уголок. Рядом Парк Победы и метро.",
    features: ["Wi-Fi", "Кондиционер", "Стиральная машина", "Посудомоечная машина", "Телевизор", "Детская кроватка", "Парковка", "Лифт"],
    images: ["https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800", "https://images.unsplash.com/photo-1560185009-5bf9f2849488?w=800", "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800"],
    rating: 4.9,
    reviews: 45,
    available: true,
    type: '3rooms'
  },
  {
    id: 9,
    title: "Минимализм на Лиговском",
    address: "Лиговский пр., 67",
    metro: "Лиговский проспект",
    price: 3900,
    rooms: 1,
    area: 35,
    floor: 2,
    totalFloors: 5,
    guests: 2,
    description: "Лаконичная студия в стиле минимализм. Всё необходимое для комфортного проживания. Отличная транспортная развязка, близко к центру.",
    features: ["Wi-Fi", "Кондиционер", "Стиральная машина", "Телевизор", "Фен"],
    images: ["https://images.unsplash.com/photo-1554995207-c18c203602cb?w=800", "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=800", "https://images.unsplash.com/photo-1585412727339-54e4bae3bbf9?w=800"],
    rating: 4.5,
    reviews: 118,
    available: true,
    type: 'studio'
  },
  {
    id: 10,
    title: "Историческая квартира у Русского музея",
    address: "ул. Зодчего Росси, 3",
    metro: "Гостиный двор",
    price: 6800,
    rooms: 2,
    area: 62,
    floor: 3,
    totalFloors: 4,
    guests: 4,
    description: "Квартира в историческом доме с высокими потолками и лепниной. Бережно отреставрирована, сочетает классику и современный комфорт. Рядом Русский музей.",
    features: ["Wi-Fi", "Кондиционер", "Стиральная машина", "Телевизор", "Камин", "Высокие потолки"],
    images: ["https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800", "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800", "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800"],
    rating: 4.9,
    reviews: 56,
    available: true,
    type: '2rooms'
  }
];
