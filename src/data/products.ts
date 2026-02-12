export interface Product {
    id: number;
    name: string;
    brand: string;
    price: string;
    image: string;
    images?: string[];
    category: string;
    description?: string;
    rating?: number;
    reviews?: number;
    sizes?: string[];
}

export const PRODUCTS: Product[] = [
    {
        id: 1,
        name: "Velvet Matte Lipstick",
        brand: "VELOUR",
        price: "$34.00",
        image: "https://images.unsplash.com/photo-1586776977607-310e9c725c37?auto=format&fit=crop&q=80&w=800",
        images: [
            "https://images.unsplash.com/photo-1586776977607-310e9c725c37?auto=format&fit=crop&q=80&w=800",
            "https://images.unsplash.com/photo-1591360236630-4e0ef4b2e88a?auto=format&fit=crop&q=80&w=800"
        ],
        category: "Makeup",
        description: "A weightless, long-wearing lipstick with a velvety matte finish that stays comfortable all day. Enriched with vitamin E and jojoba oil for hydrated lips.",
        rating: 4.8,
        reviews: 245,
        sizes: ["Standard", "Mini"]
    },
    {
        id: 2,
        name: "Hydrating Cloud Cream",
        brand: "LUMIÈRE SKIN",
        price: "$65.00",
        image: "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&q=80&w=800",
        images: [
            "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&q=80&w=800",
            "https://images.unsplash.com/photo-1521319349896-19396dc1f4b0?auto=format&fit=crop&q=80&w=800"
        ],
        category: "Skincare",
        description: "Deeply hydrate and nourish your skin with our cloud-like cream. Infused with ceramides and sea buckthorn oil for a radiant, plump finish.",
        rating: 4.7,
        reviews: 89,
        sizes: ["50ml", "100ml"]
    },
    {
        id: 3,
        name: "Santal 33 Essence",
        brand: "AROMA",
        price: "$120.00",
        image: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=800",
        images: [
            "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=800"
        ],
        category: "Fragrance",
        description: "An iconic fragrance that captures the spirit of the American West. Notes of sandalwood, papyrus, and leather create a lasting, unisex signature.",
        rating: 4.9,
        reviews: 512,
        sizes: ["50ml", "100ml"]
    },
    {
        id: 4,
        name: "Silk Glow Foundation",
        brand: "ELITE",
        price: "$52.00",
        image: "https://images.unsplash.com/photo-1596462502278-27bfdc4033c8?auto=format&fit=crop&q=80&w=800",
        images: [
            "https://images.unsplash.com/photo-1596462502278-27bfdc4033c8?auto=format&fit=crop&q=80&w=800"
        ],
        category: "Makeup",
        description: "Achieve a flawless, radiant complexion with our light-reflecting foundation. Medium coverage with a second-skin feel.",
        rating: 4.6,
        reviews: 176,
        sizes: ["30ml"]
    },
    {
        id: 5,
        name: "Oud Wood Cologne",
        brand: "AROMA",
        price: "$145.00",
        image: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&q=80&w=800",
        category: "Fragrance",
        description: "A rare and exotic fragrance exploring the smoky, incense-filled intensity of oud wood combined with cardamom and amber.",
        rating: 4.8,
        reviews: 94,
        sizes: ["50ml", "100ml"]
    },
    {
        id: 6,
        name: "Midnight Repair Eye Oil",
        brand: "LUMIERE",
        price: "$72.00",
        image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&q=80&w=800",
        category: "Skincare",
        description: "Revitalize the delicate eye area while you sleep. Our potent blend of botanical oils reduces the appearance of fine lines and dark circles.",
        rating: 4.5,
        reviews: 112,
        sizes: ["15ml"]
    }
];

export const FEATURED_PRODUCT: Product = {
    id: 7,
    name: "Radiance Dew Serum",
    brand: "LUMIÈRE SKIN",
    price: "$89.00",
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    images: [
        "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1612444530582-fc66183b16f7?auto=format&fit=crop&q=80&w=800"
    ],
    category: "Skincare",
    description: "Experience the ultimate glow with our Radiance Dew Serum. This lightweight, fast-absorbing formula is packed with Vitamin C and Hyaluronic Acid.",
    rating: 4.9,
    reviews: 128,
    sizes: ["30ml", "50ml"]
};
