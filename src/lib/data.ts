export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  featured?: boolean;
};

export type ContactMessage = {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
  read: boolean;
};

export type Order = {
  id: string;
  customer: string;
  items: number;
  total: number;
  status: "pendiente" | "enviado" | "entregado";
  date: string;
};

export const products: Product[] = [
  {
    id: "1",
    name: "Caja de Chocolates",
    description: "Selección premium de bombones artesanales con rellenos suaves.",
    price: 24.99,
    image:
      "https://images.unsplash.com/photo-1548907047-3d0c49c7d4e8?q=80&w=800&auto=format&fit=crop",
    category: "Chocolates",
    featured: true,
  },
  {
    id: "2",
    name: "Gomitas Arcoíris",
    description: "Gomitas suaves con sabores frutales, ideales para compartir.",
    price: 8.5,
    image:
      "https://images.unsplash.com/photo-1582058091505-f87a2e55a40f?q=80&w=800&auto=format&fit=crop",
    category: "Gomitas",
    featured: true,
  },
  {
    id: "3",
    name: "Cupcakes Deluxe",
    description: "Cupcakes esponjosos con buttercream y toppings coloridos.",
    price: 18.0,
    image:
      "https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?q=80&w=800&auto=format&fit=crop",
    category: "Repostería",
    featured: true,
  },
  {
    id: "4",
    name: "Paleta Gourmet",
    description: "Paletas artesanales con fruta natural y toques cítricos.",
    price: 4.5,
    image:
      "https://images.unsplash.com/photo-1563805042-7684c019e1cb?q=80&w=800&auto=format&fit=crop",
    category: "Paletas",
  },
  {
    id: "5",
    name: "Mix Dulce Fiesta",
    description: "Surtido variado para cumpleaños, baby showers y eventos.",
    price: 32.0,
    image:
      "https://images.unsplash.com/photo-1519864600265-abb23847ef2c?q=80&w=800&auto=format&fit=crop",
    category: "Surtidos",
    featured: true,
  },
  {
    id: "6",
    name: "Caramelos Clásicos",
    description: "Receta tradicional con sabores vainilla, miel y canela.",
    price: 6.75,
    image:
      "https://images.unsplash.com/photo-1581798459219-318e76acfc83?q=80&w=800&auto=format&fit=crop",
    category: "Caramelos",
  },
];

export const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1519864600265-abb23847ef2c?q=80&w=600&auto=format&fit=crop",
    alt: "Variedad de dulces coloridos",
  },
  {
    src: "https://images.unsplash.com/photo-1582058091505-f87a2e55a40f?q=80&w=600&auto=format&fit=crop",
    alt: "Gomitas en exhibición",
  },
  {
    src: "https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?q=80&w=600&auto=format&fit=crop",
    alt: "Cupcakes decorados",
  },
  {
    src: "https://images.unsplash.com/photo-1548907047-3d0c49c7d4e8?q=80&w=600&auto=format&fit=crop",
    alt: "Chocolates artesanales",
  },
  {
    src: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?q=80&w=600&auto=format&fit=crop",
    alt: "Helados y paletas",
  },
  {
    src: "https://images.unsplash.com/photo-1581798459219-318e76acfc83?q=80&w=600&auto=format&fit=crop",
    alt: "Caramelos clásicos",
  },
];

export const stats = [
  { value: "12K+", label: "Clientes felices" },
  { value: "80+", label: "Productos únicos" },
  { value: "15", label: "Años de experiencia" },
  { value: "4.9", label: "Valoración media" },
];

export const features = [
  {
    icon: "🍬",
    title: "Ingredientes premium",
    description: "Seleccionamos materias primas de calidad para un sabor inolvidable.",
  },
  {
    icon: "🚚",
    title: "Envío rápido",
    description: "Entregas en 24-48 h con empaque seguro y presentación cuidada.",
  },
  {
    icon: "🎁",
    title: "Regalos personalizados",
    description: "Cajas y detalles a medida para cumpleaños, bodas y corporativos.",
  },
  {
    icon: "💝",
    title: "Hecho con cariño",
    description: "Cada pedido se prepara artesanalmente por nuestro equipo local.",
  },
];

export const mockMessages: ContactMessage[] = [
  {
    id: "m1",
    name: "Laura Méndez",
    email: "laura@email.com",
    subject: "Pedido corporativo",
    message: "Necesito 50 cajas para un evento de empresa el próximo mes.",
    createdAt: "2026-05-14T10:30:00",
    read: false,
  },
  {
    id: "m2",
    name: "Carlos Ruiz",
    email: "carlos@email.com",
    subject: "Consulta alérgenos",
    message: "¿Tienen opciones sin gluten en la línea de gomitas?",
    createdAt: "2026-05-13T16:45:00",
    read: true,
  },
];

export const mockOrders: Order[] = [
  {
    id: "SC-1042",
    customer: "Ana Torres",
    items: 3,
    total: 51.49,
    status: "pendiente",
    date: "2026-05-15",
  },
  {
    id: "SC-1041",
    customer: "Miguel Soto",
    items: 1,
    total: 24.99,
    status: "enviado",
    date: "2026-05-14",
  },
  {
    id: "SC-1040",
    customer: "Elena Vargas",
    items: 5,
    total: 89.25,
    status: "entregado",
    date: "2026-05-12",
  },
];

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: "EUR",
  }).format(price);
}
