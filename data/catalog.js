/**
 * ============================================================================
 * SANGITA SNACKS (mh22.in) — STORE & PRODUCT CONFIGURATION
 * ============================================================================
 * This is the ONLY file you need to edit to update:
 *   - Shop phone / WhatsApp number, email, address, business hours, FSSAI/GST
 *   - Product names, descriptions, images, pack sizes, prices & stock status
 *   - Placeholder/sample price notice banner
 *   - Payment settings (keep phonePeActive as false until approved!)
 *
 * How to edit on GitHub:
 *   1. Open data/catalog.js in your GitHub repository.
 *   2. Click the pencil (Edit) icon.
 *   3. Update any text or number inside the quotes / numbers below.
 *   4. Click "Commit changes" — mh22.in updates automatically.
 * ============================================================================
 */

window.STORE_CONFIG = {
  brandName: "Sangita Snacks",
  tagline: "Tea Powder & Maharashtrian Farasan",
  domain: "mh22.in",
  shortCode: "MH22",

  // Replace these placeholders with your real business details before launch.
  contact: {
    // Digits only with country code (India = 91). Example: "919876543210"
    whatsappNumber: "91XXXXXXXXXX",
    phoneDisplay: "+91 XXXXX XXXXX",
    email: "orders@mh22.in",
    addressLine1: "[Shop / House No., Street Name]",
    addressLine2: "[Area, City, Maharashtra - PIN Code]",
    businessHours: "[Mon – Sat: 9:00 AM – 8:00 PM | Sun: Closed]",
    // Leave blank "" to hide from footer until ready, or replace placeholder.
    fssaiNumber: "[FSSAI License No. — Update Before Launch]",
    gstNumber: "", // Optional: e.g. "27XXXXX0000X1Z5"
    instagramUrl: "", // Optional: e.g. "https://instagram.com/yourhandle"
  },

  // Honest launch flags
  notices: {
    // Set to false once you have entered your final retail prices & details.
    showSamplePriceNotice: true,
    samplePriceNoticeText:
      "Placeholder prices & shop details are shown until final launch. Exact totals are confirmed on WhatsApp before payment or dispatch.",
  },

  // Delivery settings (simple flat message — no fake promises)
  shipping: {
    freeDeliveryThreshold: null, // Example: 999 (set to null to keep simple)
    standardChargeNote: "Calculated & confirmed on WhatsApp based on delivery PIN code and weight.",
    dispatchNote: "[Dispatch time placeholder — e.g. 1–2 working days after confirmation]",
  },

  // Payment settings
  payments: {
    whatsappOrderActive: true,
    // IMPORTANT: Keep false until your PhonePe merchant account is officially approved.
    phonePeActive: false,
    checkoutNote:
      "Orders are currently placed and confirmed through WhatsApp. Payment details are shared only after confirming availability and delivery charges. Online payment (PhonePe) is not active yet.",
  },

  // Store categories
  categories: [
    {
      id: "all",
      label: "All Products",
    },
    {
      id: "tea",
      label: "Tea Powder",
      shortDescription: "Rich, aromatic chai blends packed for everyday Indian cups.",
      image: "assets/images/tea-ctc.jpg",
    },
    {
      id: "farasan",
      label: "Maharashtrian Farasan",
      shortDescription: "Crispy, savory snacks crafted in classic Maharashtrian style.",
      image: "assets/images/farasan-mixture.jpg",
    },
  ],

  /**
   * PRODUCTS LIST
   * --------------------------------------------------------------------------
   * To ADD a product: copy one object `{ ... },` and update the fields.
   * To HIDE a product temporarily: set `inStock: false`.
   * To UPDATE a price: change the `price` number (in Indian Rupees, no ₹ sign).
   * To CHANGE pack sizes: edit the `variants` array.
   */
  products: [
    // ===================== TEA POWDER =====================
    {
      id: "strong-ctc-tea",
      name: "Strong CTC Tea Powder",
      marathiHint: "Chai Patti",
      category: "tea",
      badge: "Everyday Chai",
      featured: true,
      inStock: true,
      image: "assets/images/tea-ctc.jpg",
      shortDescription:
        "Full-bodied granular CTC tea powder brewed for a strong, brisk morning cup with milk.",
      description:
        "A rich, brisk everyday tea powder selected for Indian-style milk chai. Brews quickly to a deep amber colour with a clean, invigorating finish. Store in an airtight container away from moisture.",
      ingredientsPlaceholder: "[Update exact blend/origin details — e.g. 100% CTC Black Tea]",
      shelfLifePlaceholder: "[Update shelf life — e.g. 12 months from packaging]",
      variants: [
        { size: "250 g", price: 110 },
        { size: "500 g", price: 210 },
        { size: "1 kg", price: 400 },
      ],
    },
    {
      id: "special-masala-tea",
      name: "Masala Chai Tea Blend",
      marathiHint: "Masala Chaha",
      category: "tea",
      badge: "Spiced Blend",
      featured: true,
      inStock: true,
      image: "assets/images/tea-masala.jpg",
      shortDescription:
        "Aromatic CTC tea balanced with traditional warming spices for fragrant homemade masala chai.",
      description:
        "Our spiced chai blend pairs brisk tea granules with comforting notes of cardamom, clove, cinnamon, and dry ginger. Ideal for afternoon chai sessions or welcoming guests.",
      ingredientsPlaceholder: "[Update exact spice blend & tea composition]",
      shelfLifePlaceholder: "[Update shelf life — e.g. 9–12 months from packaging]",
      variants: [
        { size: "250 g", price: 145 },
        { size: "500 g", price: 280 },
        { size: "1 kg", price: 540 },
      ],
    },
    // ===================== MAHARASHTRIAN FARASAN =====================
    {
      id: "tikha-mix-farasan",
      name: "Classic Tikha Mix Farasan",
      marathiHint: "Tikhat Farasan",
      category: "farasan",
      badge: "Popular Snack",
      featured: true,
      inStock: true,
      image: "assets/images/farasan-mixture.jpg",
      shortDescription:
        "Crispy savory mixture of sev, roasted peanuts, chana dal, boondi, flakes, and curry leaves.",
      description:
        "A classic Maharashtrian tea-time mixture tossed with balanced spices for satisfying crunch in every handful. Enjoy straight from the pack alongside hot chai or as a topping for poha and upma.",
      ingredientsPlaceholder: "[Update exact ingredients, oil used & allergen info]",
      shelfLifePlaceholder: "[Update shelf life — e.g. 2–3 months in sealed pack]",
      variants: [
        { size: "250 g", price: 95 },
        { size: "500 g", price: 180 },
        { size: "1 kg", price: 350 },
      ],
    },
    {
      id: "crispy-bhakarwadi",
      name: "Crispy Bhakarwadi",
      marathiHint: "Bhakarwadi",
      category: "farasan",
      badge: "Classic",
      featured: true,
      inStock: true,
      image: "assets/images/farasan-bhakarwadi.jpg",
      shortDescription:
        "Golden flaky pinwheel rolls filled with a tangy, lightly spiced coconut-masala filling.",
      description:
        "Traditional Maharashtrian spiral rolls that balance crisp outer pastry with a flavourful sweet-tangy-spicy dry masala centre. Great for travel jars, evening tea, and festive sharing.",
      ingredientsPlaceholder: "[Update exact ingredients, oil used & allergen info]",
      shelfLifePlaceholder: "[Update shelf life — e.g. 2–3 months in sealed pack]",
      variants: [
        { size: "250 g", price: 115 },
        { size: "500 g", price: 220 },
        { size: "1 kg", price: 420 },
      ],
    },
    {
      id: "bhajani-chakli",
      name: "Crispy Bhajani Chakli",
      marathiHint: "Bhajani Chakli",
      category: "farasan",
      badge: "Traditional",
      featured: true,
      inStock: true,
      image: "assets/images/farasan-chakli.jpg",
      shortDescription:
        "Ridged savory spirals seasoned with toasted sesame seeds, cumin, and warming spices.",
      description:
        "A crunchy Maharashtrian household favourite shaped in classic ridged spirals. Best enjoyed crisp with hot evening chai, lunchboxes, or family gatherings.",
      ingredientsPlaceholder: "[Update exact flour mix, oil used & allergen info]",
      shelfLifePlaceholder: "[Update shelf life — e.g. 30–60 days in airtight pack]",
      variants: [
        { size: "250 g", price: 125 },
        { size: "500 g", price: 240 },
        { size: "1 kg", price: 460 },
      ],
    },
    {
      id: "patal-poha-chivda",
      name: "Patal Poha Chivda",
      marathiHint: "Patal Pohe Chivda",
      category: "farasan",
      badge: "Light Crunch",
      featured: true,
      inStock: true,
      image: "assets/images/farasan-chivda.jpg",
      shortDescription:
        "Thin, airy flattened rice flakes tossed with roasted peanuts, chana dal, and curry leaves.",
      description:
        "Delicate, lightly seasoned chivda that makes an easy everyday snack without feeling heavy. A classic Maharashtrian accompaniment for both morning and evening tea.",
      ingredientsPlaceholder: "[Update exact ingredients, oil used & allergen info]",
      shelfLifePlaceholder: "[Update shelf life — e.g. 2–3 months in sealed pack]",
      variants: [
        { size: "250 g", price: 90 },
        { size: "500 g", price: 170 },
        { size: "1 kg", price: 330 },
      ],
    },
    /*
     * TO ADD MORE PRODUCTS:
     * Save a square photo in assets/images/ (e.g. farasan-sev.jpg), then copy
     * this template and remove the comment marks around it:
     *
     * {
     *   id: "crispy-tikha-sev",
     *   name: "Crispy Tikha Sev",
     *   marathiHint: "Tikhat Shev",
     *   category: "farasan", // "tea" or "farasan"
     *   badge: "Tea-Time Staple",
     *   featured: false,
     *   inStock: true,
     *   image: "assets/images/farasan-sev.jpg",
     *   shortDescription: "Fine, crisp gram-flour sev seasoned gently with red chilli.",
     *   description: "Versatile and crunchy Maharashtrian-style spiced sev.",
     *   ingredientsPlaceholder: "[Update exact ingredients & allergen info]",
     *   shelfLifePlaceholder: "[Update shelf life]",
     *   variants: [
     *     { size: "250 g", price: 90 },
     *     { size: "500 g", price: 170 },
     *     { size: "1 kg", price: 330 },
     *   ],
     * },
     */
  ],
};
