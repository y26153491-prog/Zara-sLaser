import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import fs from "fs";

// Initialize express app
const app = express();
const PORT = 3000;

app.use(express.json());

// In-memory simple database state
const DB_FILE = path.join(process.cwd(), "data-store.json");

interface DBStructure {
  appointments: any[];
  profiles: Record<string, {
    name: string;
    phone: string;
    loyaltyPoints: number;
    referralsCount: number;
    referralCode: string;
    tier: string;
    progressHistory: any[];
  }>;
}

const defaultDB: DBStructure = {
  appointments: [
    {
      id: "apt-1",
      clientName: "Zara Khan",
      clientPhone: "03337558600",
      serviceId: "laser-1",
      serviceName: "Laser Hair Removal (Full Face)",
      category: "laser",
      dateTime: "2026-06-02T11:00",
      status: "confirmed",
      isVirtualConsultation: false,
      notes: "First laser hair removal session."
    },
    {
      id: "apt-2",
      clientName: "Alizah Shah",
      clientPhone: "03001234567",
      serviceId: "beauty-1",
      serviceName: "Hydrafacial Elite Treatment",
      category: "beauty",
      dateTime: "2026-06-05T14:30",
      status: "pending",
      isVirtualConsultation: true,
      notes: "Requested virtual pre-assessment."
    }
  ],
  profiles: {
    "03337558600": {
      name: "Zara Khan",
      phone: "03337558600",
      loyaltyPoints: 1250,
      referralsCount: 2,
      referralCode: "ZARALASER50",
      tier: "Gold",
      progressHistory: [
        {
          date: "2026-05-15",
          weightKg: 68.5,
          waistCm: 82,
          skinClearanceRating: 6,
          notations: "Initial skincare assessment + Hydrafacial done."
        },
        {
          date: "2026-05-28",
          weightKg: 67.1,
          waistCm: 80,
          skinClearanceRating: 8,
          notations: "Skin looking noticeably brighter. Weight down by 1.4kg following fitness diet."
        }
      ]
    },
    "03001234567": {
      name: "Alizah Shah",
      phone: "03001234567",
      loyaltyPoints: 350,
      referralsCount: 0,
      referralCode: "ALIZAHFASTRX",
      tier: "Bronze",
      progressHistory: [
        {
          date: "2026-05-29",
          weightKg: 74,
          waistCm: 89,
          skinClearanceRating: 5,
          notations: "Registered for ladies physical toning & brightness consultation."
        }
      ]
    }
  }
};

let db: DBStructure = { ...defaultDB };

function loadDB() {
  try {
    if (fs.existsSync(DB_FILE)) {
      const data = fs.readFileSync(DB_FILE, "utf-8");
      db = JSON.parse(data);
    } else {
      saveDB();
    }
  } catch (err) {
    console.error("Error loading database file:", err);
  }
}

function saveDB() {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), "utf-8");
  } catch (err) {
    console.error("Error saving database file:", err);
  }
}

// Load initial DB state
loadDB();

// Initialize dynamic Gemini SDK
let aiClient: GoogleGenAI | null = null;
function getAI(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    aiClient = new GoogleGenAI({
      apiKey: key || "MOCK_KEY",
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// 1. Health Endpoint
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    time: new Date().toISOString(),
    aiConfigured: !!process.env.GEMINI_API_KEY,
    databaseLoaded: true
  });
});

// 2. Fetch Active Appointments
app.get("/api/appointments", (req, res) => {
  res.json(db.appointments);
});

// 3. Create Appointment
app.post("/api/appointments", (req, res) => {
  const { clientName, clientPhone, serviceId, serviceName, category, dateTime, isVirtualConsultation, notes } = req.body;
  if (!clientName || !clientPhone || !serviceId || !serviceName || !dateTime) {
    return res.status(400).json({ error: "Missing required booking details (Name, Phone, Service, DateTime)" });
  }

  const newApt = {
    id: `apt-${Date.now()}`,
    clientName,
    clientPhone,
    serviceId,
    serviceName,
    category: category || "beauty",
    dateTime,
    status: "pending",
    isVirtualConsultation: !!isVirtualConsultation,
    notes: notes || ""
  };

  db.appointments.push(newApt);

  // Update or create user profile for loyalty points
  const cleanPhone = clientPhone.trim();
  if (!db.profiles[cleanPhone]) {
    db.profiles[cleanPhone] = {
      name: clientName,
      phone: cleanPhone,
      loyaltyPoints: 100, // Sign up reward
      referralsCount: 0,
      referralCode: `${clientName.substring(0, 4).toUpperCase()}${Math.floor(100 + Math.random() * 900)}`,
      tier: "Bronze",
      progressHistory: []
    };
  } else {
    // Add points for booking
    db.profiles[cleanPhone].loyaltyPoints += 150;
    
    // Automatically recalculate tiers
    const pts = db.profiles[cleanPhone].loyaltyPoints;
    if (pts >= 1500) {
      db.profiles[cleanPhone].tier = "VIP Rose Gold";
    } else if (pts >= 1000) {
      db.profiles[cleanPhone].tier = "Gold";
    } else if (pts >= 500) {
      db.profiles[cleanPhone].tier = "Silver";
    }
  }

  saveDB();
  res.json({ success: true, appointment: newApt, profile: db.profiles[cleanPhone] });
});

// 4. Look up Profile
app.post("/api/profile/lookup", (req, res) => {
  const { phone, clientName } = req.body;
  if (!phone) {
    return res.status(400).json({ error: "Phone number is required." });
  }
  const cleanPhone = phone.trim();
  let profile = db.profiles[cleanPhone];
  
  if (!profile) {
    // Create lazy profile with welcoming starting points
    profile = {
      name: clientName || "Valued Client",
      phone: cleanPhone,
      loyaltyPoints: 100, // Launch welcome reward
      referralsCount: 0,
      referralCode: `ZARA${Math.floor(1000 + Math.random() * 9000)}`,
      tier: "Bronze",
      progressHistory: [
        {
          date: new Date().toISOString().split('T')[0],
          notes: "Account established. Registered in Larkana Digital Directory."
        }
      ]
    };
    db.profiles[cleanPhone] = profile;
    saveDB();
  }

  // Get active appointments for this profile
  const userAppointments = db.appointments.filter(a => a.clientPhone === cleanPhone);

  res.json({ profile, appointments: userAppointments });
});

// 5. Update Training & Skin Progress Tracker
app.post("/api/profile/update-progress", (req, res) => {
  const { phone, weightKg, waistCm, skinClearanceRating, notations } = req.body;
  if (!phone) {
    return res.status(400).json({ error: "Phone number is required to update progress." });
  }

  const cleanPhone = phone.trim();
  const profile = db.profiles[cleanPhone];
  if (!profile) {
    return res.status(404).json({ error: "Profile not found. Please establish your profile first by searching or booking." });
  }

  const progressEntry = {
    date: new Date().toISOString().split("T")[0],
    weightKg: weightKg ? parseFloat(weightKg) : undefined,
    waistCm: waistCm ? parseFloat(waistCm) : undefined,
    skinClearanceRating: skinClearanceRating ? parseInt(skinClearanceRating) : undefined,
    notations: notations || "Routine progress checkpoint update"
  };

  profile.progressHistory.unshift(progressEntry);
  profile.loyaltyPoints += 50; // reward for tracker check-in

  saveDB();
  res.json({ success: true, profile });
});

// 6. Submit Referral Rewards Code
app.post("/api/profile/referral", (req, res) => {
  const { phone, referCode } = req.body;
  if (!phone || !referCode) {
    return res.status(400).json({ error: "Missing referrer or referee identifiers." });
  }

  const cleanPhone = phone.trim();
  const targetCode = referCode.trim().toUpperCase();

  const profile = db.profiles[cleanPhone];
  if (!profile) {
    return res.status(404).json({ error: "User profile not established yet." });
  }

  // Look for any owner of this code
  let foundOwnerKey = "";
  for (const k of Object.keys(db.profiles)) {
    if (db.profiles[k].referralCode.toUpperCase() === targetCode) {
      if (k !== cleanPhone) { // Prevent self-referral
        foundOwnerKey = k;
        break;
      }
    }
  }

  if (!foundOwnerKey) {
    return res.status(400).json({ error: "Invalid Referral Code. Please check the code and try again." });
  }

  // Reward both parties
  db.profiles[foundOwnerKey].loyaltyPoints += 500; // Recipient owner gets 500 pts
  db.profiles[foundOwnerKey].referralsCount += 1;
  
  profile.loyaltyPoints += 250; // Applicant gets 250 pts

  saveDB();
  res.json({
    success: true,
    bonusEarned: 250,
    newPoints: profile.loyaltyPoints,
    referrerName: db.profiles[foundOwnerKey].name
  });
});

// 7. AI Advisor: Beauty Advisor, Fitness Trainer and Booking Chatbot
app.post("/api/ai/advisor", async (req, res) => {
  const { mode, prompt, context } = req.body;
  
  if (!mode || typeof mode !== "string") {
    return res.status(400).json({ error: "Advisor mode ('beauty' | 'coach' | 'assessment' | 'suggester' | 'chat') is required." });
  }

  const normalizedMode = mode.toLowerCase();
  let systemInstruction = "";

  if (normalizedMode === "beauty" || normalizedMode === "assessment") {
    systemInstruction = `
      You are "Dr. Zara's Premium AI Skin & Beauty Advisor" at Zara's Laser & Fitness Studio in Larkana, Pakistan.
      We operate daily from 10:00 AM to 10:00 PM. Tell customers detailed advice about skincare, laser facials, Hydrafacial Elite,
      pigmentation removals, acne treatments, skin brightening and anti-aging remedies. Always sound expert, empathetic, elite
      yet highly professional. Make references to Larkana local context if suitable (e.g., climate like high summer heat in Larkana
      requiring double sun protection and active hydration, local bridal traditions, skin types commonly found in the region).
      Always suggest specific treatments offered at our clinic (Hydrafacial, Skin Rejuvenation, Acne Scar Removal, Deep Cleansing Facial).
      At the end of your advice, formulate custom treatments suggestion steps and friendly encourage booking a real session or virtual consultation.
      Keep advice structurally clean using elegant markdown. Avoid meta comments or robotic tokens.
    `;
  } else if (normalizedMode === "coach") {
    systemInstruction = `
      You are "Zara's AI Fitness & Weight-Loss Coach" at Zara's Laser & Fitness Studio in Larkana, Pakistan.
      You are an expert personal fitness trainer, dietitian, and lifestyle expert helping women and men transform their bodies and health.
      Provide detailed advice covering strength conditioning, ladies fitness training, body toning, cardiovascular interval workouts,
      and custom nutritional guidelines suitable for Larkana residents (suggesting organic, locally-available protein types, seasonal Pakistani fruits/vegetables like dates, melons, spinach, lentils, chicken salads, whilst avoiding deep fried items like samosas/pakoras, suggesting green tea).
      Sound motivating, supportive, expert, and results-focused. List our in-house fitness packages (Ladies Toning, Cardio Program, Personal Training VIP).
      Output beautifully structured guidelines with headings, nutritional bullet points, and workout routines.
    `;
  } else if (normalizedMode === "suggester") {
    systemInstruction = `
      You are "Zara's Treatment Suggestion System". Based on the client's responses (including skincare concerns, skin sensitivity, fitness activities, and primary targets),
      output a custom "Combination Treatment Blueprint" containing the most appropriate Laser + Skincare + Fitness services available at the Larkana studio.
      Explain WHY this specific plan was chosen, duration, estimated weeks before visible improvements, and the benefits of each. Format with distinct headers, and a summary box.
    `;
  } else {
    // General chat
    systemInstruction = `
      You are the "Zara Studio Digital Assistant". You help clients with booking inquiries, treatment details, opening hours, pricing, membership benefits, and services.
      Keep interactions extremely friendly, concise, and helpful. Always refer to our treatments: Laser Hair Removal, Hydrafacial, Skin Brightening, Bridal Packages, Strength Toning, and VIP Memberships.
      If a client asks how to book, show them the step-by-step: enter name and phone in our booking engine, choose a service, pick date and time, and click "Confirm Reservation". Explain that they earn 150 Loyalty points for booking.
      Studio location: H55X+QJR, Larkana, Pakistan (Near Larkana Medical College / bypass road area).
      Studio phone: +92 333 7558600.
      Hours: Open Daily 10:00 AM – 10:00 PM.
    `;
  }

  // If Gemini API Key is missing, run high-quality simulator mode
  if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === "MY_GEMINI_API_KEY" || process.env.GEMINI_API_KEY === "MOCK_KEY") {
    console.log("No valid Gemini API key found, running simulator...");
    const simulatedResponse = getSimulatedAdvisorResponse(normalizedMode, prompt, context);
    return res.json({ text: simulatedResponse, simulated: true });
  }

  try {
    const ai = getAI();
    let userPromptString = prompt || "Hello! Introduce yourself first and tell me how you can assist me today.";
    if (context) {
      userPromptString = `[CONTEXT OF USER ATRIBUTES: ${JSON.stringify(context)}]\n\nUSER PROMPT: ${userPromptString}`;
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: userPromptString,
      config: {
        systemInstruction,
        temperature: 0.7,
        topP: 0.9,
      }
    });

    const aiText = response.text;
    res.json({ text: aiText, simulated: false });
  } catch (error: any) {
    console.error("Gemini API call failed, backing up with simulator:", error);
    const simulatedResponse = getSimulatedAdvisorResponse(normalizedMode, prompt, context);
    res.json({ text: simulatedResponse, error: error.message, simulated: true });
  }
});

// High quality localized simulator if keys are absent
function getSimulatedAdvisorResponse(mode: string, prompt: string, context?: any): string {
  const p = (prompt || "").toLowerCase();
  
  if (mode === "beauty" || mode === "assessment") {
    let response = `### Sparkle & Glow Skin Prescription ✨\n\n`;
    response += `Thank you for sharing your concerns with our AI Skin Specialist at **Zara's Laser & Fitness Studio** here in Larkana. \n\n`;
    
    if (p.includes("acne") || p.includes("pimple") || p.includes("scar")) {
      response += `#### 🩺 Clinical Analysis of Acne & Scars:\n`;
      response += `Given Larkana's extreme dry summer summer heat and high humidity during rains, active sebaceous glands can get clogged easily, causing cystic acne and heavy hyperpigmentation. \n\n`;
      response += `#### 💆 Recommended Laser & Skincare Treatments:\n`;
      response += `- **Acne Scar Laser Removal Treatments**: Non-invasive fractionated energy stimulates quick cellular repair and replaces skin with fresh collagen tiles.\n`;
      response += `- **Hydrafacial Elite**: Multi-stage vortex extraction eliminates deep blackheads, controls sebum, and saturates the skin with concentrated salicylic acid.\n\n`;
      response += `#### 🏠 Daily Larkana Home Care Discipline:\n`;
      response += `1. **Squeaky Clean Wash**: Wash face thrice daily to clear dust and perspiration.\n`;
      response += `2. **Zinc-based Sun Screen**: Larkana heat is heavy with UV radiation. Use matte sunscreen SPF 50+ hourly.\n`;
      response += `3. **Hyaluronic Acid Serum**: Protects the skin barrier during laser procedures.`;
    } else if (p.includes("pigment") || p.includes("dark") || p.includes("bright") || p.includes("tan")) {
      response += `#### 🌟 Brightening & Pigmentation Remediation:\n`;
      response += `Hyperpigmentation is common in Larkana due to direct intense UV exposure. Our treatment plan is targeted to lighten dark spots and produce a glowing, radiant complexion.\n\n`;
      response += `#### 💆 Recommended Treatment Solutions:\n`;
      response += `- **Pigmentation Treatment (Laser-tuned)**: Breaks apart stubborn melanin blocks under the dermal surface safely.\n`;
      response += `- **Premium Skin Brightening Laser Facial**: Restores soft, pearlescent glow and evens out bridal skin tones.\n\n`;
      response += `#### 🗓️ Home Prescription Guidelines:\n`;
      response += `Avoid outdoor exposure during midday peak solar cycles. Drink 3.5 liters of filtered water daily to hydrate skin barrier. Apply vitamin C serums under sunscreen.`;
    } else {
      response += `#### ✨ Comprehensive Skin Consultation Details:\n`;
      response += `To establish a flawless porcelain sheen on your skin under Pakistani summer conditions, we suggest a custom dual laser facial regimen coupled with Hydrafacial Elite monthly. \n\n`;
      response += `#### 🛡️ Elite In-House Laser Studio Programs:\n`;
      response += `- **Laser Skin Tightening & Anti-Aging Care**: Restores natural elastin fibers to reduce smile lines.\n`;
      response += `- **Premium Hydrafacial & Deep Cleansing Facials**: Absolute foundational purification for flawless skin quality.`;
    }
    
    response += `\n\n💬 *Ready for your digital transformation? Secure an online booking in Larkana with code **ZARALASER10** for special VIP discounts!*`;
    return response;
  }
  
  if (mode === "coach") {
    let response = `### 🏋️ Zara's Premium Transformation blueprint\n\n`;
    response += `Welcome back! I am your AI Fitness & Slimming Personal Coach at Zara's Larkana. Let's design a powerful body recomposition script just for you.\n\n`;
    
    if (p.includes("weight") || p.includes("lose") || p.includes("fat") || p.includes("slim")) {
      response += `#### 🔥 Larkana Slimming & Fat Loss Strategy:\n`;
      response += `Our focus is combining cardio-acceleration with structural weight resistance to melt stubborn fat safely whilst building athletic muscle definition.\n\n`;
      response += `#### 🍗 Customized Nutrition Guidelines (Pakistani Balanced Diet):\n`;
      response += `- **Proteins**: Lean grilled chicken, egg whites, split yellow dal (yellow lentils), and local cottage cheese (paneer).\n`;
      response += `- **Complex Carbs**: Barley and wholewheat rotis (chapati), oats, and red local rice (limit white rice).\n`;
      response += `- **Fiber Power**: Cucumber, beetroot salads, spinach, and fresh mint raita (using low fat yogurt).\n`;
      response += `- **Avoid**: Samosas, biryani oils, commercial mithai, and pakoras.\n\n`;
      response += `#### 🏃 Target Full Body Fat Melting Protocol:\n`;
      response += `1. **Fast Cardio**: 35 mins fast walking / light jogging daily at sunrise.\n`;
      response += `2. **Toning Circuits**: Squats, glute bridges, alternate lunges, plank taps, and mountain climbers.`;
    } else {
      response += `#### 💪 Elite Body Toning & Conditioning Protocol:\n`;
      response += `Designed to maximize muscular definition, firm up target tissue sectors (thighs, waist, back, arms), and enhance athletic endurance.\n\n`;
      response += `#### 🏋️ Weight Toning Workouts & Services:\n`;
      response += `- **Strength Training & Body Toning**: Structural weights work under certified professional Larkana coaches.\n`;
      response += `- **Ladies Fitness Training Special**: Private comfortable environment with specialized female trainers.\n\n`;
      response += `#### 🥑 Lifestyle Coaching Tip:\n`;
      response += `Take plenty of water in the evening. Sleep 8 full hours to normalize fat regulation and recovery mechanisms.`;
    }
    
    response += `\n\n💥 *Our gym at Larkana bypass has private slots for ladies. Make your booking reservation to unlock private ladies fitness sessions today!*`;
    return response;
  }

  if (mode === "suggester") {
    return `### 📋 Customized Combinational Wellness Blueprint\n\nBased on your skin profile indicators and fitness goals, our expert algorithm suggests the following premium schedule:\n\n1. **Aesthetic Target**: Monthly **Hydrafacial Elite** with **Laser Skin Brightening Facial**\n   - *Why*: Deep purification followed by pigmentation regulation will neutralize tan lines and restore radiant skin.\n\n2. **Physical Target**: **3 Month Transformation Weight Loss Gym Membership**\n   - *Why*: Combined fat-burning cardio + structured female/male strength toning under personal guides to reach ideal goals.\n\n3. **Dietary Integration**: Avoid sugar-loaded items, replace with hydrating local smoothies (Mint-margarita without sugar, fresh lemon water), and consume high fibers.\n\n👉 *Book this combined VIP Transformation package today to earn double loyalty rewards!*`;
  }

  // Assistant chatbot fallback
  return `Hello there! I am your interactive Zara Laser & Fitness Assistant. 🌸 I can provide instant information on treatments, prices, our Larkana clinic hours, mapping directions, or booking schedules.\n\n**Quick Studio Guide:**\n- 🕒 **Hours:** Open daily from 10:00 AM to 10:00 PM.\n- 📍 **Location:** H55X+QJR, Larkana, Pakistan (Opposite Medical campus / main bypass road).\n- 📞 **Phone:** +92 333 7558600.\n\n*Would you like to learn about our Laser Hair Removal, Bridal Hydrafacial Packages, Weight Loss Gym setups, or how to claim your 250 Loyalty Point referral discount?*`;
}

// Vite and static asset path serving setup
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
