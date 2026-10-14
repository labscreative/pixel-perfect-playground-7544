import pink from "@/assets/bouquet-pink.jpg";
import red from "@/assets/bouquet-red.jpg";
import mixed from "@/assets/bouquet-mixed.jpg";
import hero from "@/assets/hero.jpg";

export type Category = "Rose Bouquets" | "Mixed Flower Bouquets";
export type Product = {
  slug: string;
  name: string;
  price: number;
  category: Category;
  description: string;
  images: string[];
};

// Placeholder WhatsApp number — replace with the real business number.
export const WHATSAPP_NUMBER = "254700000000";

export const formatKsh = (n: number) => `KSh ${n.toLocaleString("en-KE")}`;

export const whatsappLink = (text: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

export const products: Product[] = [
  { slug: "classic-pink", name: "Classic Pink", price: 1200, category: "Rose Bouquets", description: "Fresh pink roses, baby's breath, wrapped in elegant paper.", images: [hero, pink] },
  { slug: "blush-romance", name: "Blush Romance", price: 1400, category: "Rose Bouquets", description: "White & pink roses, baby's breath, for a soft and timeless look.", images: [pink, hero] },
  { slug: "pink-whisper", name: "Pink Whisper", price: 1400, category: "Rose Bouquets", description: "Pink roses with delicate baby's breath, beautifully wrapped.", images: [hero, pink] },
  { slug: "sweet-serenity", name: "Sweet Serenity", price: 1500, category: "Rose Bouquets", description: "Soft pink roses, baby's breath, wrapped in luxurious paper.", images: [pink, hero] },
  { slug: "pure-elegance", name: "Pure Elegance", price: 1500, category: "Rose Bouquets", description: "White roses, baby's breath, clean and graceful.", images: [pink, mixed] },
  { slug: "red-passion", name: "Red Passion", price: 1700, category: "Rose Bouquets", description: "Premium red roses, classic and bold.", images: [red, hero] },
  { slug: "meadow-dream", name: "Meadow Dream", price: 1600, category: "Mixed Flower Bouquets", description: "Roses, lilies, greenery and baby's breath for a fresh, elegant vibe.", images: [mixed, pink] },
  { slug: "forever-love", name: "Forever Love", price: 1600, category: "Mixed Flower Bouquets", description: "Roses, gypsophila, and seasonal flowers, wrapped with love.", images: [mixed, hero] },
  { slug: "blush-and-white", name: "Blush & White", price: 1600, category: "Mixed Flower Bouquets", description: "Pink & white roses with greens, perfect for any occasion.", images: [pink, mixed] },
];

export const addOns = [
  { id: "card", name: "Gift card with message", price: 200 },
  { id: "chocolates", name: "Chocolates", price: 800 },
  { id: "teddy", name: "Teddy bear", price: 1500 },
];
