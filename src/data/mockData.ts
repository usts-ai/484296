export type StockStatus = "disponible" | "bientot_rupture" | "rupture";

export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  points: number;
  status: StockStatus;
  quantity: number;
  image: string;
}

export interface Stand {
  id: number;
  name: string;
  distance: string;
  open: boolean;
  stockLevel: number;
}

export interface EmailCampaign {
  id: number;
  title: string;
  audience: string;
  openRate: number;
  status: "active" | "scheduled" | "draft";
  color: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Bowl Mediterraneen",
    category: "Plats chauds",
    price: 12.9,
    points: 130,
    status: "disponible",
    quantity: 48,
    image:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80",
  },
  {
    id: 2,
    name: "Wrap Poulet Curry",
    category: "Snacking",
    price: 8.5,
    points: 85,
    status: "bientot_rupture",
    quantity: 6,
    image:
      "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=600&q=80",
  },
  {
    id: 3,
    name: "Salade Detox",
    category: "Frais",
    price: 9.2,
    points: 92,
    status: "disponible",
    quantity: 32,
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=80",
  },
  {
    id: 4,
    name: "Tarte Citron",
    category: "Desserts",
    price: 5.5,
    points: 55,
    status: "rupture",
    quantity: 0,
    image:
      "https://images.unsplash.com/photo-1519915028121-7d348381d128?w=600&q=80",
  },
  {
    id: 5,
    name: "Smoothie Tropical",
    category: "Boissons",
    price: 6.8,
    points: 68,
    status: "disponible",
    quantity: 24,
    image:
      "https://images.unsplash.com/photo-1505252585467-12642a4524ae?w=600&q=80",
  },
  {
    id: 6,
    name: "Burger Artisanal",
    category: "Plats chauds",
    price: 14.5,
    points: 145,
    status: "bientot_rupture",
    quantity: 4,
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80",
  },
];

export const stands: Stand[] = [
  { id: 1, name: "Stand Marche Central", distance: "0,3 km", open: true, stockLevel: 92 },
  { id: 2, name: "Kiosque Gare Nord", distance: "0,8 km", open: true, stockLevel: 67 },
  { id: 3, name: "Food Truck Parc", distance: "1,2 km", open: false, stockLevel: 0 },
];

export const emailCampaigns: EmailCampaign[] = [
  {
    id: 1,
    title: "Offre geo : clients a 500m",
    audience: "2 340 abonnes",
    openRate: 68,
    status: "active",
    color: "#E60023",
  },
  {
    id: 2,
    title: "Relance points fidelite",
    audience: "1 120 membres VIP",
    openRate: 54,
    status: "scheduled",
    color: "#FF6F00",
  },
  {
    id: 3,
    title: "Nouveau menu saison",
    audience: "5 800 contacts",
    openRate: 42,
    status: "draft",
    color: "#4CAF50",
  },
];

export const salesData = [
  { day: "Lun", value: 72 },
  { day: "Mar", value: 85 },
  { day: "Mer", value: 91 },
  { day: "Jeu", value: 78 },
  { day: "Ven", value: 96 },
  { day: "Sam", value: 112 },
  { day: "Dim", value: 88 },
];

export const statusLabels: Record<StockStatus, string> = {
  disponible: "Disponible",
  bientot_rupture: "Bientot en rupture",
  rupture: "Rupture de stock",
};

export const statusColors: Record<StockStatus, string> = {
  disponible: "#4CAF50",
  bientot_rupture: "#FF6F00",
  rupture: "#E60023",
};
