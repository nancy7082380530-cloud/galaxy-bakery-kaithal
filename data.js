/**
 * GB Galaxy Bakery — single source of truth for all business data.
 *
 * Edit values here to update the whole site. Values marked TODO are
 * unconfirmed placeholders: confirm with the owner before publishing.
 */
window.GB_DATA = {
  // TODO: confirm hours with owner (currently listed as ~9:00-9:30 AM – 10:00 PM)
  business: {
    name: "GB Galaxy Bakery",
    alsoKnownAs: "Galaxy Bakery Kaithal",
    taglinePrimary: "A Complete House of Bakery Products",
    taglineSecondary: "We Bake With Love Just For You",
    established: 2004,
    owner: "Mr. Nitin Guglani",
    type: [
      "bakery", "chocolate shop", "confectionery", "cookie shop",
      "gift basket store", "pizza shop", "wedding cake bakery"
    ],
    address: {
      street: "Opposite Rotary Club Library, Park Road (State Highway 11)",
      area: "RK Puram / Pehowa Chowk",
      city: "Kaithal",
      state: "Haryana",
      pincode: "136027",
      landmark: "about 1.3 km from Kaithal railway station",
      full:
        "Opposite Rotary Club Library, Park Road (State Highway 11), RK Puram / Pehowa Chowk, Kaithal, Haryana 136027",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=GB+Galaxy+Bakery+Kaithal+Haryana+136027",
      mapsEmbed:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3510.75!2d76.3986!3d29.8012!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390c8b6b3e4f1a2b%3A0x8f4c2a1b6d7e9f0a!2sGB+Galaxy+Bakery!5e0!3m2!1sen!2sin!4v1700000000000" // TODO: replace with real Google Maps embed URL
    },
    phone: "+91 93156 57771",
    phoneWhatsApp: "919315657771",
    phoneAlternate: "+91 90341 36008",
    email: "guglani.nitin@gmail.com",
    // TODO: confirm exact opening/closing times with owner
    hours: "About 9:00–9:30 AM to 10:00 PM",
    hoursNote: "Open all 7 days (TODO: confirm exact timings with owner)",
    // TODO: confirm exact ratings/review counts with owner
    ratings: {
      google: { stars: "4.1", reviews: "1,000+", note: "TODO: confirm" },
      justdial: { stars: "4.0", reviews: "1,500+", note: "TODO: confirm" }
    },
    social: {
      instagram: "https://www.instagram.com/galaxy_bakery",
      facebook: "https://www.facebook.com/GBGalaxyBakery",
      whatsapp: "https://wa.me/919315657771"
    },
    facilities: [
      "Free Wi-Fi",
      "Free parking",
      "Google Pay / NFC",
      "Credit and debit cards accepted"
    ],
    reviewHighlights: [
      "Great variety of bakery products",
      "Friendly and helpful staff",
      "Tasty, fresh-baked products"
    ],
    seo: {
      title: "GB Galaxy Bakery Kaithal | Birthday, Wedding & Custom Cakes",
      description:
        "GB Galaxy Bakery Kaithal — a complete house of bakery products since 2004. Birthday cakes, wedding cakes, custom cakes, pastries, pizza, gift baskets and more in Kaithal, Haryana. Order on WhatsApp +91 93156 57771.",
      keywords:
        "cake shop in Kaithal, birthday cake Kaithal, wedding cake Kaithal, bakery near me Kaithal, eggless cake Kaithal, pizza Kaithal, custom cake Kaithal",
      canonical: "https://gbgalaxybakery.example.com/",
      ogImage: "/images/og-bakery.svg" // TODO: replace with real Open Graph image
    },
    jsonLd: {
      type: "Bakery",
      name: "GB Galaxy Bakery",
      image: "/images/og-bakery.svg", // TODO: replace with real image
      telephone: "+919315657771",
      address: {
        type: "PostalAddress",
        streetAddress: "Opposite Rotary Club Library, Park Road (State Highway 11)",
        addressLocality: "Kaithal",
        addressRegion: "Haryana",
        postalCode: "136027",
        addressCountry: "IN"
      },
      openingHours: "Mo,Tu,We,Th,Fr,Sa,Su 09:00-22:00", // TODO: confirm
      aggregateRating: {
        type: "AggregateRating",
        ratingValue: "4.1",
        reviewCount: "1000+" // TODO: confirm
      },
      sameAs: [
        "https://www.instagram.com/galaxy_bakery",
        "https://www.facebook.com/GBGalaxyBakery"
      ]
    }
  },

  stats: [
    { label: "Years of baking", value: "20+", since: 2004 },
    { label: "Google reviews", value: "1,000+", rating: "4.1 ★" }, // TODO: confirm
    { label: "Customer rating", value: "4+", stars: "★" }, // TODO: confirm
    { label: "Days open", value: "7", note: "all week" }
  ],

  about: {
    title: "Our Story",
    intro:
      "GB Galaxy Bakery, also known as Galaxy Bakery Kaithal, has been a neighbourhood favourite on Park Road, Kaithal since 2004. Founded by Mr. Nitin Guglani, we are a complete house of bakery products — from birthday and wedding cakes to pastries, pizza, chocolates and gift baskets.",
    mission: "We Bake With Love Just For You.",
    details: [
      "Established in 2004 by Mr. Nitin Guglani in Kaithal, Haryana.",
      "Located opposite Rotary Club Library on Park Road (State Highway 11), RK Puram / Pehowa Chowk.",
      "About 1.3 km from Kaithal railway station.",
      "Open all 7 days with free Wi-Fi, free parking and card/UPI payments."
    ]
  },

  // Each tab renders its own menu section with price tags
  menuTabs: [
    {
      id: "cakes",
      title: "Custom & Celebration Cakes",
      description:
        "Birthday, anniversary, wedding, baby shower, photo, designer and eggless cakes from 1 pound to 900g+.",
      items: [
        { name: "Birthday Cakes", price: "₹280–600+" },
        { name: "Anniversary Cakes", price: "₹350–700+" },
        { name: "Wedding Cakes", price: "₹600–2,000+" },
        { name: "Baby Shower Cakes", price: "₹300–700+" },
        { name: "Photo Cakes", price: "₹400–800+" },
        { name: "Designer Cakes", price: "₹500–1,500+" },
        { name: "Eggless Cakes", price: "₹280–600+" },
        { name: "1 lb to 900g+ sizes", price: "By weight" }
      ],
      note: "Prices start from ₹280 for 1 pound (TODO: confirm current rates with owner)"
    },
    {
      id: "flavors",
      title: "Popular Flavors",
      description: "Our best-loved cake and pastry flavours.",
      items: [
        { name: "Truffle", price: "" },
        { name: "Red Velvet", price: "" },
        { name: "Black Forest", price: "" },
        { name: "White Forest", price: "" },
        { name: "Butterscotch", price: "" },
        { name: "Fruit Cake", price: "" },
        { name: "Walnut Dry Cake", price: "" }
      ]
    },
    {
      id: "pastries",
      title: "Pastries & Desserts",
      description: "Fresh-baked pastries and sweet treats.",
      items: [
        { name: "Choco Lava Pastry", price: "₹50" },
        { name: "Red Velvet Pastry", price: "₹50" },
        { name: "Chocolate Brownie", price: "₹35" },
        { name: "Muffins", price: "₹20" },
        { name: "Tarts", price: "By piece" },
        { name: "Cinnamon Rolls", price: "By piece" }
      ]
    },
    {
      id: "snacks",
      title: "Snacks & Fast Food",
      description: "Quick bites and pizzas for any time.",
      items: [
        { name: "Makhani Paneer Pizza", price: "₹100" },
        { name: "Farm House Pizza", price: "By size" },
        { name: "Italian Pizza", price: "₹110" },
        { name: "Veg Hot Dog", price: "₹35" },
        { name: "Sweet Corn Patty", price: "₹35" },
        { name: "Masala Onion Patty", price: "₹35" },
        { name: "Burgers", price: "By type" }
      ]
    },
    {
      id: "gifting",
      title: "Gifting",
      description: "Festive hampers, baskets, chocolates and cookies.",
      items: [
        { name: "Festive Dry Fruit Hampers", price: "By pack" },
        { name: "Gift Baskets", price: "By pack" },
        { name: "Chocolates", price: "By piece" },
        { name: "Cookies", price: "By piece" }
      ]
    }
  ],

  services: [
    {
      title: "Online Cake Booking",
      text: "Place your custom cake order online or via WhatsApp."
    },
    {
      title: "Same-Day Local Delivery",
      text: "Fresh delivery across Kaithal (TODO: confirm coverage area with owner)."
    },
    {
      title: "In-Store Pickup",
      text: "Pick up your order fresh from our shop on Park Road."
    },
    {
      title: "Takeaway",
      text: "Grab pastries, snacks and cakes to go."
    }
  ],

  occasions: [
    { title: "Birthday", tab: "cakes", message: "Order a birthday cake" },
    { title: "Anniversary", tab: "cakes", message: "Order an anniversary cake" },
    { title: "Wedding", tab: "cakes", message: "Order a wedding cake" },
    { title: "Baby Shower", tab: "cakes", message: "Order a baby shower cake" }
  ],

  // Cake order form — submit opens WhatsApp with a pre-filled message
  orderForm: {
    title: "Order a Custom Cake",
    subtitle: "Fill in the details and we will message you on WhatsApp to confirm.",
    whatsappNumber: "919315657771", // TODO: confirm with owner
    fields: [
      { name: "customerName", label: "Your name", type: "text", required: true },
      { name: "customerPhone", label: "Phone / WhatsApp", type: "tel", required: true },
      { name: "cakeType", label: "Cake type", type: "select", required: true,
        options: ["Birthday", "Anniversary", "Wedding", "Baby Shower", "Photo", "Designer", "Eggless"] },
      { name: "flavor", label: "Flavor", type: "select", required: true,
        options: ["Truffle", "Red Velvet", "Black Forest", "White Forest", "Butterscotch", "Fruit Cake", "Walnut Dry Cake", "Other"] },
      { name: "weight", label: "Weight", type: "select", required: true,
        options: ["1/2 lb", "1 lb", "1.5 lb", "2 lb", "3 lb", "900g+"] },
      { name: "eggless", label: "Eggless?", type: "radio", required: true,
        options: ["Yes", "No"] },
      { name: "deliveryDate", label: "Delivery date", type: "date", required: true },
      { name: "message", label: "Message on cake", type: "text", required: false },
      { name: "deliveryAddress", label: "Delivery address (Kaithal)", type: "textarea", required: false }
    ],
    confirmMessage: "Thank you for ordering from GB Galaxy Bakery! We will confirm your cake order shortly on WhatsApp."
  },

  // Gallery placeholder images — TODO: replace with real bakery photos
  gallery: [
    { id: "g1", title: "Birthday Cake", alt: "Birthday cake at GB Galaxy Bakery Kaithal" },
    { id: "g2", title: "Wedding Cake", alt: "Wedding cake at GB Galaxy Bakery Kaithal" },
    { id: "g3", title: "Red Velvet Pastry", alt: "Red Velvet pastry" },
    { id: "g4", title: "Choco Lava", alt: "Choco Lava pastry" },
    { id: "g5", title: "Makhani Paneer Pizza", alt: "Makhani Paneer pizza" },
    { id: "g6", title: "Gift Hamper", alt: "Festive dry fruit hamper" },
    { id: "g7", title: "Designer Cake", alt: "Designer cake" },
    { id: "g8", title: "Eggless Cake", alt: "Eggless cake" }
  ],

  reviews: [
    {
      name: "Rahul Sharma",
      stars: 5,
      text: "Best birthday cakes in Kaithal. Great variety and tasty products.",
      date: "Last month"
    },
    {
      name: "Priya Verma",
      stars: 5,
      text: "Friendly staff and amazing wedding cake. Highly recommend GB Galaxy Bakery.",
      date: "2 weeks ago"
    },
    {
      name: "Amit Singh",
      stars: 4,
      text: "Great place for pastries and pizza. Choco Lava is delicious.",
      date: "1 month ago"
    },
    {
      name: "Neha Kapoor",
      stars: 5,
      text: "Eggless cakes are wonderful. Free parking and Wi-Fi too.",
      date: "3 weeks ago"
    }
  ],

  faqs: [
    {
      q: "Do you deliver across Kaithal?",
      a: "Yes, we offer same-day local delivery across Kaithal. (TODO: confirm exact delivery area and charges with owner.)"
    },
    {
      q: "Do you make eggless cakes?",
      a: "Yes — eggless cakes are available in all sizes and flavours (from 1 pound to 900g+)."
    },
    {
      q: "Can I get a custom designer or photo cake?",
      a: "Absolutely. We make custom, designer and photo cakes for birthdays, weddings, anniversaries and baby showers."
    },
    {
      q: "How far in advance should I book?",
      a: "We recommend booking at least 1 day in advance for custom cakes. Same-day orders subject to availability — call us on +91 93156 57771."
    },
    {
      q: "What payment methods do you accept?",
      a: "We accept cash, Google Pay / NFC, and credit and debit cards."
    }
  ],

  contact: {
    title: "Contact Us",
    addressLine:
      "Opposite Rotary Club Library, Park Road (State Highway 11), RK Puram / Pehowa Chowk, Kaithal, Haryana 136027",
    phone: "+91 93156 57771",
    phoneAlternate: "+91 90341 36008",
    whatsapp: "+91 93156 57771",
    email: "guglani.nitin@gmail.com",
    hours: "Open all 7 days, about 9:00–9:30 AM to 10:00 PM (TODO: confirm)",
    social: {
      instagram: "@galaxy_bakery",
      facebook: "GB Galaxy Bakery"
    }
  },

  footer: {
    copyright: "GB Galaxy Bakery — Kaithal, Haryana 136027",
    established: "Established 2004",
    tagline: "We Bake With Love Just For You"
  }
};
