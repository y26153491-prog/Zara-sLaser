import { Service, BeforeAfterEntry, BlogPost, Review } from "./types";

export const SERVICES: Service[] = [
  // Laser
  {
    id: "laser-1",
    category: "laser",
    name: "Advanced Laser Hair Removal",
    description: "Permanently terminate unwanted hair. Fast, pain-free cooling sapphire tips customized for local skin temperaments.",
    duration: "45 mins",
    price: "PKR 4,500/session",
    benefits: ["Smooth, flawless hair-free skin", "Sapphire touch pain cooling", "Zero downtime, fast healing cycles"]
  },
  {
    id: "laser-2",
    category: "laser",
    name: "Aqueous Laser Skin Rejuvenation",
    description: "State-of-the-art non-ablative laser targeting deep cellular levels to remove fine lines and dullness.",
    duration: "60 mins",
    price: "PKR 6,500/session",
    benefits: ["Boosts natural collagen synthesis", "Corrects fine sun damage and wrinkles", "Reveals baby-soft skin texture"]
  },
  {
    id: "laser-3",
    category: "laser",
    name: "Pigmentation & Sun Tan Regulation",
    description: "Highly focused treatment to break down melanin clusters caused by intensive Larkana sun exposure.",
    duration: "40 mins",
    price: "PKR 5,000/session",
    benefits: ["Fades dark spots and patchy sun-tanning", "Creates completely even skin tone", "Highly safe, tested on typical Pakistani Fitzpatrick skin types"]
  },
  {
    id: "laser-4",
    category: "laser",
    name: "Acne Scar Thermo-Erasing",
    description: "Fractional thermal stimulation to build fresh skin tissues in indented pits and clear historic lesions.",
    duration: "50 mins",
    price: "PKR 5,500/session",
    benefits: ["Smoothens deep indentations", "Sanitizes acne-causing gland pathways", "Restores firm, unified skin barrier"]
  },

  // Beauty
  {
    id: "beauty-1",
    category: "beauty",
    name: "Hydrafacial Elite Treatment",
    description: "Premium multi-layer hydradermabrasion system. Synergistic deep pore exfoliation, extraction, and antioxidant hydration.",
    duration: "60 mins",
    price: "PKR 5,000/session",
    benefits: ["Instantly purges deep blackheads", "Imbues long-term luminous brightness", "Floods skin with hydration serums"]
  },
  {
    id: "beauty-2",
    category: "beauty",
    name: "Premium Skin Brightening Treatment",
    description: "Luxe custom oxygen-boosted deep cleanser with gold-infused serums and rich vitamin complexes.",
    duration: "50 mins",
    price: "PKR 3,500/session",
    benefits: ["Intense instant illumination", "Corrects environmental fatigue", "Ideal pre-event instant glow booster"]
  },
  {
    id: "beauty-3",
    category: "beauty",
    name: "Bridal Transformation Royale Protocol",
    description: "Multi-session skin purification and contouring programs designed specifically for brides-to-be.",
    duration: "120 mins",
    price: "PKR 15,000/package",
    benefits: ["Comprehensive cellular glow preparation", "Detoxifies skin surface lines", "Includes complementary hand & neck rejuvenation sessions"]
  },

  // Fitness
  {
    id: "fit-1",
    category: "fitness",
    name: "Ladies Fitness Toning Circle",
    description: "Comfortable, completely private modern studio gym space designed for women's athletic and toning needs.",
    duration: "60 mins",
    price: "PKR 4,000/month",
    benefits: ["Private space with qualified female trainers", "Custom weight resistance programs", "Supports holistic body tightening"]
  },
  {
    id: "fit-2",
    category: "fitness",
    name: "Weight Loss & Cellular Slimming",
    description: "Intense cardio-acceleration complexes and body weight recomposition designed to shed excess fat quickly.",
    duration: "60 mins",
    price: "PKR 5,000/month",
    benefits: ["High-calorie burn rate metabolic activation", "Targeted abdominal and hip sculpting", "Weekly fat percentage tracking checks"]
  },
  {
    id: "fit-3",
    category: "fitness",
    name: "Strength Conditioning & Physique Toning",
    description: "Full modern resistance gym access with structured personal plans to build endurance and power.",
    duration: "75 mins",
    price: "PKR 6,000/month",
    benefits: ["Optimizes posture and spine support", "Increases lean mass indices", "Includes advanced dumbbell training tracks"]
  },

  // Wellness
  {
    id: "well-1",
    category: "wellness",
    name: "Expert Nutrition & Lifestyle Analysis",
    description: "Strategic analysis of metabolic parameters to design custom Pakistani meal patterns.",
    duration: "45 mins",
    price: "PKR 2,500/session",
    benefits: ["Localized high-protein meal blueprints", "Harmonizes gut health and skin quality", "Includes calorie counting guides"]
  },
  {
    id: "well-2",
    category: "wellness",
    name: "Advanced Body Bio-Analysis",
    description: "Precise evaluation of BMI, skeletal muscle index, hydration metrics, and stubborn fat layers.",
    duration: "30 mins",
    price: "PKR 1,500/session",
    benefits: ["Accurate body composition readout", "Pinpoints stubborn visceral fat zones", "Enables hyper-personalized workout planning"]
  }
];

export const BEFORE_AFTER_GALLERY: BeforeAfterEntry[] = [
  {
    id: "gallery-1",
    category: "laser",
    title: "Laser Hair Removal (Chin & Jawline)",
    description: "Completed 6 sessions on dense facial hair with advanced sapphire ice cooling.",
    beforeUrl: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=500&q=80", // beautiful clean skin shots
    afterUrl: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=500&q=80",
    clientName: "Sana M.",
    testimonial: "The difference is miraculous! No more waxing pain or razor bumps. Truly the best decision I ever made."
  },
  {
    id: "gallery-2",
    category: "slimming",
    title: "Full Body Toning & Slimming Program",
    description: "8-week high-metabolic ladies group fitness and nutritional habit modification.",
    beforeUrl: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?w=500&q=80",
    afterUrl: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=500&q=80",
    clientName: "Nusrat J.",
    testimonial: "Lost 9.5 kg in 2 months with Zara's ladies fitness and diet regime. My energy is higher than ever!"
  },
  {
    id: "gallery-3",
    category: "skincare",
    title: "Hydrafacial Elite: Pigmentation Clear",
    description: "3 sessions of hydradermabrasion paired with targeted sun-tan laser regulation.",
    beforeUrl: "https://images.unsplash.com/photo-1508243694844-44a585f5ee4e?w=500&q=80",
    afterUrl: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=500&q=80",
    clientName: "Amna R.",
    testimonial: "My skin was highly tanned and dry due to the intense Larkana afternoon climate. This treatment brought back my original glowing skin!"
  },
  {
    id: "gallery-4",
    category: "toning",
    title: "Physique Toning & Sculpting Program",
    description: "12-week strength conditioning, core reinforcement, and glute training.",
    beforeUrl: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=500&q=80",
    afterUrl: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?w=500&q=80",
    clientName: "Kiran S.",
    testimonial: "Excellent supportive environment. Highly hygienic and private, perfect for working women."
  }
];

export const BLOGS: BlogPost[] = [
  {
    id: "blog-1",
    title: "Sizzling Larkana Summers: The Complete Skincare Shield Guide",
    category: "Skincare Education",
    summary: "How to prevent severe hyperpigmentation, collagen loss, and sun-tanning under Pakistan's summer peak UV cycles.",
    content: "Larkana is famed for its historic warmth, but peak summer UV indexes can cause accelerated collagen deterioration and dark patchy tanning. To protect your skin, prioritize sunscreen layers (minimum SPF 50 Broad-Spectrum) every 2.5 hours. Furthermore, incorporating dual-phase Hydrafacial therapy monthly deeply purges sweat pores, keeps hydration pools intact, and neutralizes environmental melanin triggers. Drink plenty of cucumber-mint infused waters to sustain cellular volume.",
    date: "May 25, 2026",
    readTime: "4 mins read",
    author: "Dr. Zara (Skin Specialist)",
    imageUrl: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&q=80"
  },
  {
    id: "blog-2",
    title: "The Ultimate Bridal Glow Strategy Guide",
    category: "Beauty Tips",
    summary: "A timeline guide to combining laser skin brighteners and metabolic fitness workouts for stunning bridal confidence.",
    content: "Every bride deserves a flawless, pearl-like bridal emission. Our Royale Bridal Protocol pairs Hydrafacials with Laser Rejuvenation over 6 weeks. Combine this with our Ladies fitness shaping workouts twice weekly to burn active visceral stores and tighten back and core lines. This creates absolute synergy between physical silhouette posture and porcelain light glow on your special wedding registry date.",
    date: "May 18, 2026",
    readTime: "5 mins read",
    author: "Zara (Lead Fitness Coach)",
    imageUrl: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&q=80"
  },
  {
    id: "blog-3",
    title: "Myths and Facts: Is Laser Hair Removal Painful and Safe?",
    category: "Laser Treatment Information",
    summary: "Deconstructing misconceptions about laser hair removal and why sapphire-cooling makes it absolute bliss.",
    content: "A widespread myth is that laser treatments burn or scar the outer skin layers. In reality, our state-of-the-art hair removal modules apply high-speed cooling sapphire plates directly onto the epidermis. This cools the treatment spot to 4 degrees Celsius while the laser energy target burns safe root melanin structures deep below. Result? Zero pain, zero scarring, and permanent smoothness in fewer sessions.",
    date: "May 02, 2026",
    readTime: "3 mins read",
    author: "Dr. Zara (Laser Expert)",
    imageUrl: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=600&q=80"
  }
];

export const REVIEWS: Review[] = [
  {
    id: "rev-1",
    name: "Farah Chandio",
    rating: 5,
    text: "Truly a luxury gem in Larkana! Zara's Laser & Fitness Studio has state of the art equipment. The ladies-only gym is completely private, hygienic, and safe. I lost 8kg and did my wedding glowing Hydrafacial here. Absolute gold standard!",
    date: "1 week ago",
    source: "Google Review",
    treatment: "Royale Bridal Package + Weight Loss"
  },
  {
    id: "rev-2",
    name: "Zainab Solangi",
    rating: 5,
    text: "Best Laser Hair removal in Larkana District! Completely pain-free and fantastic visible results after just 3 sessions on my chin and face line area. Extremely helpful, professional skincare doctors.",
    date: "3 days ago",
    source: "Google Review",
    treatment: "Advanced Laser Hair Removal"
  },
  {
    id: "rev-3",
    name: "Sajjad Abro",
    rating: 5,
    text: "Outstanding physique tuning equipment and clean posture alignment. The trainers really know their bio-mechanics. The body bio-analysis is eye opening. Highly recommended!",
    date: "2 weeks ago",
    source: "Verified Guest",
    treatment: "Strength Toning & Bio-Analysis"
  }
];
