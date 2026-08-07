export const PRODUCTS = [
  {
    id: "tee-01",
    sku: "POLT-TEE-001",
    gtin: "5060948201019",
    name: "Architectural Heavyweight Tee",
    seoTitle: "Architectural Heavyweight 240 GSM Organic Tee | Plain OL T UK",
    category: "Mens",
    price: 48,
    originalPrice: 60,
    rating: 4.9,
    reviewCount: 128,
    badge: "Best Seller",
    isNew: true,
    images: [
      "./images/tee_black.png",
      "./images/tee_cream.png",
      "./images/hero_banner.png"
    ],
    colors: [
      { name: "Washed Charcoal", hex: "#2b2b2b", imageIndex: 0 },
      { name: "Raw Cream", hex: "#f4f1de", imageIndex: 1 },
      { name: "Midnight Black", hex: "#111111", imageIndex: 0 }
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    stock: {
      "S": 4,
      "M": 12,
      "L": 8,
      "XL": 2,
      "XXL": 0
    },
    deliveryEstimate: "2-3 business days",
    description: "Engineered with a boxy oversized fit and dropped shoulders, this heavy-duty tee is crafted from 240 GSM organic cotton. Built to hold its structured silhouette through years of wear.",
    fabricDetails: [
      "100% Organic Ring-Spun Cotton",
      "240 GSM Heavyweight Jersey",
      "Preshrunk fabric to eliminate shrinkage",
      "Double-needle neck collar & sleeve cuffs",
      "Sustainably dyed with low-impact eco dyes"
    ],
    washingInstructions: [
      "Machine wash cold (30°C / 86°F) inside out",
      "Line dry in shade to preserve color intensity",
      "Warm iron inside out if necessary (avoid direct print iron)",
      "Do not bleach or dry clean"
    ],
    reviews: [
      { id: 1, author: "Marcus V.", rating: 5, date: "2 days ago", title: "Unbelievable quality", comment: "The weight of the fabric is insane. Feels like luxury streetwear costing £150+. Size down if you want a tailored fit." },
      { id: 2, author: "Elena R.", rating: 5, date: "1 week ago", title: "Perfect oversized drop", comment: "Love the washed finish and structured collar. Doesn't bacon after washing!" }
    ]
  },
  {
    id: "tee-02",
    sku: "POLT-TEE-002",
    gtin: "5060948201026",
    name: "Reclaimed Typographic Tee",
    seoTitle: "Reclaimed Typographic Organic Cotton Tee | Plain OL T UK",
    category: "Womens",
    price: 45,
    originalPrice: null,
    rating: 4.8,
    reviewCount: 94,
    badge: "Eco Edition",
    isNew: true,
    images: [
      "./images/tee_cream.png",
      "./images/tee_black.png"
    ],
    colors: [
      { name: "Raw Ecru", hex: "#ece8d9", imageIndex: 0 },
      { name: "Vintage Black", hex: "#232323", imageIndex: 1 }
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    stock: {
      "XS": 6,
      "S": 15,
      "M": 10,
      "L": 3
    },
    deliveryEstimate: "2-4 business days",
    description: "Featuring understated chest screen-printing with water-based eco inks. Relaxed contemporary cut made for effortless daily styling.",
    fabricDetails: [
      "100% Unbleached Organic Cotton",
      "220 GSM Medium-Heavy Jersey",
      "Non-toxic water-based screen print",
      "Ethically milled in Portugal"
    ],
    washingInstructions: [
      "Machine wash cold inside out with similar colors",
      "Tumble dry low or hang dry",
      "Cool iron on reverse side"
    ],
    reviews: [
      { id: 1, author: "Sophie K.", rating: 5, date: "3 days ago", title: "Super cozy and minimal", comment: "The cream color goes with everything in my wardrobe. Premium feel." }
    ]
  },
  {
    id: "hoodie-01",
    sku: "POLT-HD-001",
    gtin: "5060948201033",
    name: "Heavyweight French Terry Hoodie",
    seoTitle: "Heavyweight 480 GSM French Terry Organic Hoodie | Plain OL T UK",
    category: "Hoodies",
    price: 95,
    originalPrice: 110,
    rating: 5.0,
    reviewCount: 210,
    badge: "Essential",
    isNew: false,
    images: [
      "./images/hoodie_olive.png",
      "./images/hero_banner.png"
    ],
    colors: [
      { name: "Sage Olive", hex: "#556b2f", imageIndex: 0 },
      { name: "Pitch Black", hex: "#151515", imageIndex: 1 }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    stock: {
      "S": 8,
      "M": 5,
      "L": 14,
      "XL": 1,
      "XXL": 0
    },
    deliveryEstimate: "1-3 business days",
    description: "Constructed from 480 GSM dense French Terry fleece. Double-lined hood, seamless kangaroo pocket, and heavy custom engraved metal lace tips.",
    fabricDetails: [
      "100% Organic Cotton French Terry",
      "480 GSM Super Heavyweight Fleece",
      "Pre-shrunk 100% combed cotton interior",
      "Ribbed side panels for unrestricted mobility"
    ],
    washingInstructions: [
      "Machine wash cold on gentle cycle",
      "Do not tumble dry - hang dry to preserve fleece texture",
      "Iron low if needed"
    ],
    reviews: [
      { id: 1, author: "Julian M.", rating: 5, date: "5 days ago", title: "Heavyweight perfection", comment: "This hood stays upright without sagging. Unmatched weight and warmth!" }
    ]
  },
  {
    id: "hat-01",
    sku: "POLT-HAT-001",
    gtin: "5060948201040",
    name: "Vintage Washed Cotton Cap",
    seoTitle: "Vintage Washed Embroidered Cotton Dad Cap | Plain OL T UK",
    category: "Hats",
    price: 32,
    originalPrice: null,
    rating: 4.7,
    reviewCount: 62,
    badge: "Trending",
    isNew: false,
    images: [
      "./images/hat_cap.png"
    ],
    colors: [
      { name: "Washed Black", hex: "#2d2d2d", imageIndex: 0 },
      { name: "Slate Grey", hex: "#4a4e69", imageIndex: 0 }
    ],
    sizes: ["One Size"],
    stock: {
      "One Size": 18
    },
    deliveryEstimate: "2-4 business days",
    description: "Low-profile 6-panel dad cap crafted from garment-dyed cotton twill. Features subtle tonal embroidery and an adjustable brass tri-glide buckle strap.",
    fabricDetails: [
      "100% Garment-Dyed Cotton Twill",
      "Unstructured soft crown",
      "Antiqued brass strap closure",
      "Sweat-wicking interior headband"
    ],
    washingInstructions: [
      "Spot clean with mild damp cloth",
      "Air dry flat",
      "Do not machine wash"
    ],
    reviews: [
      { id: 1, author: "David T.", rating: 5, date: "1 week ago", title: "Great fit", comment: "Fits great, has that lived-in vintage feel right out of the box." }
    ]
  },
  {
    id: "acc-01",
    sku: "POLT-ACC-001",
    gtin: "5060948201057",
    name: "Essentials Heavy Canvas Tote",
    seoTitle: "Essentials 16oz Organic Canvas Tote Bag | Plain OL T UK",
    category: "Accessories",
    price: 28,
    originalPrice: 35,
    rating: 4.9,
    reviewCount: 88,
    badge: "Gift Choice",
    isNew: true,
    images: [
      "./images/tote_bag.png"
    ],
    colors: [
      { name: "Natural Ecru", hex: "#e9e4d4", imageIndex: 0 }
    ],
    sizes: ["One Size"],
    stock: {
      "One Size": 25
    },
    deliveryEstimate: "2-3 business days",
    description: "Spacious heavy-duty 16oz cotton canvas tote bag. Reinforced double stitching on cross-straps, interior laptop sleeve, and snap key-loop.",
    fabricDetails: [
      "16 oz Heavyweight Organic Cotton Canvas",
      "Reinforced stress points & boxed corners",
      "Internal hanging key hook & pocket",
      "Dimensions: 42cm x 38cm x 12cm"
    ],
    washingInstructions: [
      "Hand wash cold with gentle detergent",
      "Line dry flat"
    ],
    reviews: [
      { id: 1, author: "Chloe B.", rating: 5, date: "4 days ago", title: "Fits everything!", comment: "Carries my 16-inch laptop, water bottle, and groceries easily." }
    ]
  }
];
