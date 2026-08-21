export const storeInfo = {
  name: "Lucky Varieties Beauty Mall",
  tagline: "Koregaon's Premier Wholesale & Retail Destination for Cosmetics, Salon Equipment & Bridal Glamour",
  handle: "@lucky_varieties_beauty_mall",
  address: "Rahimatpur Road (Above Bank of India, Near Police Station), Koregaon, Satara, Maharashtra 415501",
  phones: ["+91 7507055139", "+91 9067634555", "+91 9860964571"],
  primaryPhone: "+917507055139",
  whatsappPhone: "917507055139",
  hours: "Monday – Sunday: 9:00 AM – 9:00 PM",
  instagramUrl: "https://www.instagram.com/lucky_varieties_beauty_mall/",
  facebookUrl: "https://www.facebook.com/people/Lucky-VarietiesKoregaon/100064132439360/",
  googleMapsUrl: "https://maps.google.com/?q=Lucky+Varieties+Koregaon+Satara",
  freeShippingThreshold: 799,
  freeGiftThreshold: 1499,
  stats: {
    happyBeauticians: "1,500+",
    productsInStock: "8,000+",
    wholesaleDiscount: "Up to 40% OFF",
    yearsOfExcellence: "12+ Years"
  }
};

export const announcementsTicker = [
  "✦ FREE LUXURY BEAUTY POUCH ON ORDERS ABOVE ₹1,499 ✦",
  "⚡ FLAT 40% OFF ON PARLOUR HYDRAULIC SALON CHAIRS ⚡",
  "👑 EXCLUSIVE BRIDAL KUNDAN & TEMPLE JEWELRY SETS IN STOCK 👑",
  "📦 SAME DAY DOORSTEP DELIVERY ACROSS SATARA & KOREGAON 📦"
];

export const heroBanners = [
  {
    id: 1,
    badge: "FESTIVE BRIDAL EDITION",
    title: "Royal Bridal Glamour & Kundan Sets",
    subtitle: "Handcrafted Kundan, Heritage Temple Sets & High Pigment Bridal Cosmetics for Professional Makeup Artists.",
    ctaText: "Explore Bridal Collection",
    ctaLink: "/shop?category=jewelry",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1200&q=80",
    discount: "UP TO 35% OFF"
  },
  {
    id: 2,
    badge: "SALON OWNER EXCLUSIVE",
    title: "Hydraulic Chairs & Skincare Machinery",
    subtitle: "Heavy-duty 360° chrome chairs, hot ozone facial steamers & ring light studio bundles with GST invoicing.",
    ctaText: "Get Wholesale Quote",
    ctaLink: "/wholesale",
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=80",
    discount: "FLAT 40% WHOLESALE"
  },
  {
    id: 3,
    badge: "100% ORIGINAL GUARANTEE",
    title: "Branded Makeup Hub: Lakmé, Maybelline, MAC",
    subtitle: "Stock up your parlour vanity with foundations, matte liquid lipsticks, serums, and highlighters at bulk rates.",
    ctaText: "Shop Cosmetics",
    ctaLink: "/shop?category=cosmetics",
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=80",
    discount: "BEST PRICE IN SATARA"
  }
];

export const categoriesList = [
  {
    id: "all",
    name: "All Collection",
    icon: "Sparkles",
    count: 18
  },
  {
    id: "cosmetics",
    name: "Branded Cosmetics",
    icon: "Palette",
    count: 5,
    tagline: "Lakmé, Maybelline, Nykaa & Branded Beauty Kits"
  },
  {
    id: "furniture",
    name: "Salon Furniture",
    icon: "Armchair",
    count: 4,
    tagline: "Hydraulic Chairs, Reclining Beds & Styling Units"
  },
  {
    id: "machinery",
    name: "Skincare Machinery",
    icon: "Cpu",
    count: 3,
    tagline: "High Frequency Steamers, LED Masks & Ring Lights"
  },
  {
    id: "jewelry",
    name: "Bridal & Imitation Jewelry",
    icon: "Gem",
    count: 3,
    tagline: "Royal Kundan Sets, Chokers & Hair Ornaments"
  },
  {
    id: "wholesale",
    name: "Wholesale Combos",
    icon: "PackageCheck",
    count: 3,
    tagline: "Special Bulk Savings for Beauticians & Salons"
  }
];

export const productsData = [
  {
    id: "cos-01",
    name: "Lakmé Absolute Perfect Radiance Foundation & Compact Set",
    category: "cosmetics",
    price: 899,
    wholesalePrice: 650,
    badge: "Bestseller",
    brand: "Lakmé",
    rating: 4.9,
    reviews: 128,
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Infused with micro-crystals and vitamin B3 to illuminate skin while providing seamless medium-to-full coverage all day long.",
    features: ["All Skin Types", "Spf 30 PA++", "Dermatologically Tested", "16-Hour Wear"],
    shades: [
      { name: "Ivory Fair 01", hex: "#f3d2b7" },
      { name: "Rose Silk 02", hex: "#e5b899" },
      { name: "Golden Natural 03", hex: "#d89c72" },
      { name: "Warm Warm 04", hex: "#be8359" }
    ],
    howToUse: "Apply small dots across cleansed face and blend outwards using a damp beauty blender or foundation brush.",
    ingredients: "Micro-fine quartz crystal powders, Vitamin B3, Glycerin, Titanium Dioxide, Aqua.",
    inStock: true
  },
  {
    id: "cos-02",
    name: "Maybelline SuperStay Matte Ink Liquid Lipstick Trio",
    category: "cosmetics",
    price: 1299,
    wholesalePrice: 920,
    badge: "Trending",
    brand: "Maybelline",
    rating: 4.8,
    reviews: 94,
    image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Highly pigmented liquid lipstick offering up to 16 hours of transfer-proof matte finish. Includes top bridal shades.",
    features: ["Smudge-Proof", "Arrow Applicator", "Flawless Matte", "Waterproof"],
    shades: [
      { name: "Pioneer Red 20", hex: "#a11c27" },
      { name: "Ruler Magenta 80", hex: "#851c41" },
      { name: "Lover Pink 15", hex: "#b85c72" },
      { name: "Seductress Nude 65", hex: "#b27c6d" }
    ],
    howToUse: "Apply liquid lipstick in the center of your upper lip and follow the contours of your mouth. Allow 2 minutes to dry completely.",
    ingredients: "Isododecane, Dimethicone, Trimethylsiloxysilicate, Vitamin E, Iron Oxides.",
    inStock: true
  },
  {
    id: "cos-03",
    name: "Professional 72-Color Eyeshadow & Contour Master Palette",
    category: "cosmetics",
    price: 1850,
    wholesalePrice: 1250,
    badge: "Bridal Favorite",
    brand: "GlamMaster",
    rating: 5.0,
    reviews: 160,
    image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Ultrafine, blendable shimmer and matte pigments formulated specifically for Indian bridal and festive makeup artistry.",
    features: ["High Pigmentation", "Zero Fallout", "Shimmer + Matte", "Includes Mirror"],
    shades: [
      { name: "Royal Gold", hex: "#ffd700" },
      { name: "Ruby Sunset", hex: "#b22222" },
      { name: "Velvet Plum", hex: "#4a153b" },
      { name: "Champagne Glow", hex: "#f3e5ab" }
    ],
    howToUse: "Use a flat eyeshadow brush to pack color onto eyelids and a fluffy blending brush to soften transition shades.",
    ingredients: "Talc, Mica, Magnesium Stearate, Mineral Oil, Synthetic Fluorphlogopite.",
    inStock: true
  },
  {
    id: "cos-04",
    name: "Nykaa Skin Potion Organic Vitamin C Facial Glow Serum",
    category: "cosmetics",
    price: 799,
    wholesalePrice: 520,
    badge: "New Arrival",
    brand: "Nykaa",
    rating: 4.7,
    reviews: 75,
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Concentrated 15% Pure Vitamin C + Ferulic Acid serum that brightens dull skin and fades dark spots for parlour glowing skin.",
    features: ["Cruelty-Free", "Lightweight", "Dermatologist Approved", "Instant Radiance"],
    shades: [],
    howToUse: "Apply 3-4 drops onto clean face every morning before moisturizer. Follow with SPF.",
    ingredients: "15% L-Ascorbic Acid, Ferulic Acid, Hyaluronic Acid, Vitamin E.",
    inStock: true
  },
  {
    id: "cos-05",
    name: "MAC Studio Fix Fluid Foundation SPF 15 (Select Shades)",
    category: "cosmetics",
    price: 3300,
    wholesalePrice: 2750,
    badge: "Luxury Premium",
    brand: "M·A·C",
    rating: 4.9,
    reviews: 210,
    image: "https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Modern matte liquid foundation with oil-controlling formula. Delivers 24-hour buildable coverage.",
    features: ["Sweat-Resistant", "Non-Acnegenic", "Photogenic Finish", "Oil Free"],
    shades: [
      { name: "NC 20 Light", hex: "#edd0be" },
      { name: "NC 30 Medium", hex: "#dcb295" },
      { name: "NC 40 Warm Tan", hex: "#c99878" },
      { name: "NC 42 Deep Honey", hex: "#b48161" }
    ],
    howToUse: "Apply to well-moisturized and prepped skin using a 170 Synthetic Brush for a flawless studio look.",
    ingredients: "Octinoxate 2.5%, Titanium Dioxide 1.0%, Aqua, Cyclopentasiloxane.",
    inStock: true
  },
  {
    id: "furn-01",
    name: "Heavy Duty Hydraulic Reclining Styling Salon Chair",
    category: "furniture",
    price: 14500,
    wholesalePrice: 11800,
    badge: "Top Wholesale Seller",
    brand: "Lucky Equipments",
    rating: 4.9,
    reviews: 87,
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Heavy-duty chrome base with high-density memory foam leather cushion. 360-degree lockable rotation and smooth hydraulic height adjustment.",
    features: ["Heavy Duty Chrome Base", "360° Hydraulic Lift", "Premium PU Leather", "Reclining Backrest"],
    shades: [
      { name: "Obsidian Black", hex: "#111111" },
      { name: "Velvet Burgundy", hex: "#4a1226" },
      { name: "Royal Tan Leather", hex: "#8b5a2b" }
    ],
    howToUse: "Operate hydraulic pump using foot pedal. Recline backrest lever for facial and threading client positions.",
    ingredients: "Reinforced Stainless Steel Frame, Molded High-Density Foam, Waterproof Commercial Vinyl.",
    inStock: true
  },
  {
    id: "furn-02",
    name: "Luxury Ceramic Shampoo Station with Deep Basin Chair",
    category: "furniture",
    price: 22000,
    wholesalePrice: 17500,
    badge: "Salon Essential",
    brand: "Lucky Equipments",
    rating: 4.9,
    reviews: 62,
    image: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Ergonomic ceramic shampoo basin with hot and cold mixer faucet, shower head, and cushioned reclining leather lounge seat.",
    features: ["Adjustable Basin", "Includes Faucet & Shower", "Stain Resistant Ceramic", "Ultra Comfort Cushion"],
    shades: [
      { name: "Gloss Black", hex: "#151515" },
      { name: "Alpine White", hex: "#f5f5f5" }
    ],
    howToUse: "Connect hot and cold water inlet pipes to salon plumbing. Tilt basin to accommodate client neck height.",
    ingredients: "Grade A Glazed Ceramic, Brass Plumbing Fixtures, Heavy Steel Under-chassis.",
    inStock: true
  },
  {
    id: "furn-03",
    name: "Multi-Functional Facial & Massage Spa Bed (Foldable)",
    category: "furniture",
    price: 11200,
    wholesalePrice: 8900,
    badge: "Beautician Choice",
    brand: "Lucky Equipments",
    rating: 4.8,
    reviews: 53,
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Multi-position facial couch with removable armrests and face breather hole. Ideal for facials, waxing, and eyelash extensions.",
    features: ["Adjustable Back & Footrest", "Includes Breathing Hole", "Easy Clean Vinyl", "Sturdy Steel Frame"],
    shades: [],
    howToUse: "Adjust backrest and leg section ratchets to desired massage or facial procedure angle.",
    ingredients: "Heavy Alloy Steel Frame, High Resilience Sponge Cushioning.",
    inStock: true
  },
  {
    id: "furn-04",
    name: "Professional Rolling Salon Trolley Cart with Lockable Trays",
    category: "furniture",
    price: 3400,
    wholesalePrice: 2600,
    badge: "Wholesale Hot",
    brand: "Lucky Equipments",
    rating: 4.7,
    reviews: 110,
    image: "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=800&q=80"
    ],
    description: "5-drawer unbreakable ABS plastic trolley cart with hair dryer holder and smooth silent rolling wheels.",
    features: ["5 Slide-Out Trays", "Hair Tool Holders", "360° Smooth Casters", "Unbreakable Body"],
    shades: [],
    howToUse: "Slide trays out from left or right. Place blowdryers, curling rods, and hair brushes in top ring holders.",
    ingredients: "Impact-Resistant ABS Polymer, Noise-Reduction Rubber Wheels.",
    inStock: true
  },
  {
    id: "mach-01",
    name: "2-in-1 Warm Ozone Facial Steamer & Ozone Machine",
    category: "machinery",
    price: 4800,
    wholesalePrice: 3600,
    badge: "Parlour Must-Have",
    brand: "BeautyPro Tech",
    rating: 4.9,
    reviews: 145,
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Professional hot ozone steamer with rotating arm, essential oil diffuser cup, and auto safety shut-off sensor.",
    features: ["Ozone Sterilization", "360° Rotatable Nozzle", "Aroma Therapy Chamber", "Auto Shut-Off"],
    shades: [],
    howToUse: "Fill beaker with distilled water up to MAX line. Turn on STEAM power and press OZONE switch for deep pore cleansing.",
    ingredients: "Heat-Resistant Borosilicate Water Jar, Copper Heating Core.",
    inStock: true
  },
  {
    id: "mach-02",
    name: "Professional High Frequency Electrotherapy Facial Machine",
    category: "machinery",
    price: 3600,
    wholesalePrice: 2700,
    badge: "Acne Care",
    brand: "BeautyPro Tech",
    rating: 4.8,
    reviews: 82,
    image: "https://images.unsplash.com/photo-1512290900676-26c2750094dc?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1512290900676-26c2750094dc?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Includes 4 neon gas glass electrodes (Mushroom, Spoon, Hook, Comb) for hair growth stimulation and acne treatment.",
    features: ["4 Glass Electrodes", "Anti-Bacterial Action", "Hair Scalp Stimulator", "Adjustable Intensity"],
    shades: [],
    howToUse: "Insert desired glass tube into wand handle. Turn dial to adjust current strength. Glide gently over face or scalp.",
    ingredients: "Insulated ABS Handle, High-Frequency Argon/Neon Gas Electrodes.",
    inStock: true
  },
  {
    id: "mach-03",
    name: "18-Inch Dimmable LED Ring Light with 7-Foot Heavy Tripod",
    category: "machinery",
    price: 2999,
    wholesalePrice: 2100,
    badge: "Studio Ready",
    brand: "StudioVision",
    rating: 4.9,
    reviews: 190,
    image: "https://images.unsplash.com/photo-1598550476439-6847785fcea6?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1598550476439-6847785fcea6?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Bi-color 3200K-5600K LED ring light with 3 phone mounts and wireless remote control. Essential for bridal makeup shoots.",
    features: ["Bi-Color Dimming", "3 Smartphone Clamps", "USB Charging Port", "Includes Carry Bag"],
    shades: [],
    howToUse: "Mount ring light onto tripod stand. Adjust brightness knob or remote control for flawless photoshoot lighting.",
    ingredients: "480 Premium SMD LEDs, Aircraft Aluminum Alloy Tripod.",
    inStock: true
  },
  {
    id: "jew-01",
    name: "Royal Heritage Kundan & Pearl Bridal Choker Set",
    category: "jewelry",
    price: 4500,
    wholesalePrice: 3200,
    badge: "Bridal Exclusive",
    brand: "Lucky Jewels",
    rating: 5.0,
    reviews: 98,
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Handcrafted 24K gold plated choker necklace with matching Jhumkas, Maang Tikka, and Nath. High luster freshwater pearls.",
    features: ["24K Gold Plating", "Includes Tikka & Earrings", "Anti-Tarnish Coating", "Adjustable Dori"],
    shades: [
      { name: "Classic Royal Gold", hex: "#ffd700" },
      { name: "Emerald Green Accent", hex: "#046307" },
      { name: "Ruby Pink Accent", hex: "#b22222" }
    ],
    howToUse: "Tie dori string behind neck to adjust height. Store in velvet jewelry box away from perfumes.",
    ingredients: "High-Grade Copper Brass Alloy, Premium Kundan Glass Stones, Freshwater Pearls.",
    inStock: true
  },
  {
    id: "jew-02",
    name: "Antique Matte Finish South Indian Temple Jewelry Set",
    category: "jewelry",
    price: 3800,
    wholesalePrice: 2700,
    badge: "Traditional Classic",
    brand: "Lucky Jewels",
    rating: 4.8,
    reviews: 73,
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Exquisite Laxmi motif long Haram and short choker set with ruby-pink CZ stones and pearl drops.",
    features: ["Copper-Brass Base", "Ruby & Emerald CZ Stones", "Lightweight Wear", "Premium Box Packaging"],
    shades: [
      { name: "Antique Gold", hex: "#c5a059" }
    ],
    howToUse: "Wear short choker first followed by long haram for full traditional South Indian bridal look.",
    ingredients: "Matte Antique Polish, High Precision CZ Stones.",
    inStock: true
  },
  {
    id: "jew-03",
    name: "Velvet Bridal Bangle Set with Zircon Kada Accent",
    category: "jewelry",
    price: 1200,
    wholesalePrice: 850,
    badge: "Bestseller",
    brand: "Lucky Jewels",
    rating: 4.9,
    reviews: 140,
    image: "https://images.unsplash.com/photo-1611591475143-4f8a77503c62?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1611591475143-4f8a77503c62?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Customizable 48-piece velvet chooda bangle combo with sparkling american diamond kada extensions.",
    features: ["Custom Size Options", "Fade Resistant Velvet", "Includes Storage Box", "Multiple Color Combos"],
    shades: [
      { name: "Bridal Red", hex: "#c00d0d" },
      { name: "Royal Maroon", hex: "#540b0b" },
      { name: "Hot Pink", hex: "#e0115f" }
    ],
    howToUse: "Arrange velvet bangles between zircon kadas according to desired arm pattern.",
    ingredients: "Unbreakable Metal Bangle Core, Flocked Soft Velvet.",
    inStock: true
  },
  {
    id: "combo-01",
    name: "Complete Parlour Setup Starter Combo (Chair + Steamer + Cart)",
    category: "wholesale",
    price: 22500,
    wholesalePrice: 17999,
    badge: "Super Saver",
    brand: "Lucky Wholesale",
    rating: 5.0,
    reviews: 215,
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80"
    ],
    description: "The ultimate package for opening a new beauty parlour! Includes Hydraulic Chair + Facial Steamer + 5-Tray Rolling Cart + Ring Light.",
    features: ["Save Flat ₹4,500", "Free Delivery in Satara", "1-Year Warranty", "GST Invoice Available"],
    shades: [],
    howToUse: "Unbox and assemble parlour setup. Contact our store team for free installation guidance.",
    ingredients: "Full Parlour Equipment Hardware & Appliances.",
    inStock: true
  },
  {
    id: "combo-02",
    name: "Bridal Artist Bulk Makeup Combo (12 Lakmé & Maybelline Products)",
    category: "wholesale",
    price: 9800,
    wholesalePrice: 6999,
    badge: "Beautician Package",
    brand: "Lucky Wholesale",
    rating: 4.9,
    reviews: 180,
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Curated assortment of top foundations, primers, setting sprays, mascaras, and lipsticks for professional makeup artists.",
    features: ["100% Original Guarantee", "12 Full-Size Items", "Wholesale Invoice", "Free Vanity Pouch"],
    shades: [],
    howToUse: "Use for bridal and party client bookings.",
    ingredients: "Authentic Branded Cosmetics Package.",
    inStock: true
  },
  {
    id: "combo-03",
    name: "Skin Care & Hair Treatment Appliance Bundle",
    category: "wholesale",
    price: 8500,
    wholesalePrice: 6200,
    badge: "Special Discount",
    brand: "Lucky Wholesale",
    rating: 4.8,
    reviews: 65,
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Includes High-Frequency Electrotherapy Machine + Facial Steamer + Professional 2200W Salon Hair Dryer + Hair Straightening Iron.",
    features: ["Complete Appliance Kit", "Heavy Duty Motors", "Replacement Guarantee", "Free Consultation"],
    shades: [],
    howToUse: "Plug into salon power outlets.",
    ingredients: "Professional Hair & Skin Electrical Appliances.",
    inStock: true
  }
];

export const testimonials = [
  {
    name: "Pooja Deshmukh",
    role: "Owner, Pooja Beauty Care & Spa (Satara)",
    comment: "Lucky Varieties is my go-to shop for salon furniture and Lakmé wholesale cosmetics. Their prices are unbeatable compared to Pune markets, and their hydraulic chairs are top quality!",
    stars: 5,
    date: "2 weeks ago"
  },
  {
    name: "Snehal Shinde",
    role: "Bridal Makeup Artist (Koregaon)",
    comment: "I purchased the 18-inch Ring Light and Kundan Bridal Jewelry sets for my studio. The quality shines in photos! Highly recommend every beautician visit their store.",
    stars: 5,
    date: "1 month ago"
  },
  {
    name: "Radhika Kulkarni",
    role: "Glamour Zone Parlour",
    comment: "The wholesale discount and parlour setup starter kit saved me thousands while setting up my new branch in Satara. Customer support on WhatsApp is super fast!",
    stars: 5,
    date: "3 weeks ago"
  }
];

export const faqsList = [
  {
    question: "Do you offer wholesale prices for beauticians and salon owners?",
    answer: "Yes! We specialize in wholesale deals for salon owners, beauticians, and makeup artists. You can toggle the 'Wholesale Rates' button on our shop page or use our custom Salon Quote Estimator."
  },
  {
    question: "Are all cosmetics 100% original and authentic?",
    answer: "Absolutely. All Lakmé, Maybelline, Nykaa, L'Oréal, and M·A·C cosmetics sold at Lucky Varieties Beauty Mall are 100% genuine and direct from authorized distributors."
  },
  {
    question: "Do you deliver salon furniture and equipment across Satara and Maharashtra?",
    answer: "Yes, we provide safe doorstep transport for hydraulic chairs, facial beds, shampoo stations, and electrical appliances throughout Satara, Koregaon, Karad, Wai, and across Maharashtra."
  },
  {
    question: "Can I get a GST invoice for my parlour business purchase?",
    answer: "Yes! We issue official GST tax invoices for all salon furniture, machinery, and wholesale cosmetics orders."
  }
];
