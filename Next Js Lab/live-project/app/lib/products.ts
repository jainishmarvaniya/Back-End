export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  tags?: string[];
  features?: string[];
};

export const products: Product[] = [
  {
    id: "smart-speaker",
    name: "Smart Speaker",
    description: "A voice-controlled home assistant with room-filling sound.",
    price: 129,
    category: "Audio",
    image: "https://images.unsplash.com/photo-1585386959984-a415522c252d?auto=format&fit=crop&w=920&q=80",
    tags: ["voice", "wireless", "smart"],
    features: [
      "Multi-room audio",
      "Alexa & Google Assistant compatible",
      "Deep bass, balanced mids",
    ],
  },
  {
    id: "wireless-headphones",
    name: "Wireless Headphones",
    description: "Noise-cancelling, comfortable over-ear headphones for all-day use.",
    price: 199,
    category: "Audio",
    image: "https://images.unsplash.com/photo-1512058564366-c9e3f0d31df0?auto=format&fit=crop&w=920&q=80",
    tags: ["noise cancelling", "bluetooth", "long battery"],
    features: [
      "30+ hour battery life",
      "Active noise cancellation",
      "Comfort-fit ear cushions",
    ],
  },
  {
    id: "smartwatch",
    name: "Smartwatch",
    description: "Track your health metrics and manage notifications on the go.",
    price: 249,
    category: "Wearables",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=920&q=80",
    tags: ["fitness", "waterproof", "health"],
    features: [
      "Heart rate & sleep tracking",
      "GPS-enabled workouts",
      "Customizable watch faces",
    ],
  },
  {
    id: "portable-charger",
    name: "Portable Charger",
    description: "Fast charging on the go with a compact design.",
    price: 39,
    category: "Power",
    image: "https://images.unsplash.com/photo-1580910051077-057ba6f2e201?auto=format&fit=crop&w=920&q=80",
    tags: ["fast charging", "usb-c", "compact"],
    features: [
      "20,000mAh capacity",
      "Dual USB-C output",
      "LED power indicator",
    ],
  },
  {
    id: "wireless-mouse",
    name: "Wireless Mouse",
    description: "Ergonomic mouse with precision tracking and long battery life.",
    price: 49,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1527430253228-e93688616381?auto=format&fit=crop&w=920&q=80",
    tags: ["ergonomic", "wireless", "fast"],
    features: [
      "Silent click technology",
      "Adjustable DPI",
      "Rechargeable battery",
    ],
  },
];

export function getProductById(id: string) {
  return products.find((product) => product.id === id);
}
