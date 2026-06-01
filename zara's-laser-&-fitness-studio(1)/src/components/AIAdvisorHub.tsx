import { useState } from "react";
import { Sparkles, Dumbbell, Compass, MessageSquare, Send, RefreshCw, CheckCircle, Smartphone } from "lucide-react";
import { Message } from "../types";

export function AIAdvisorHub() {
  const [activeTab, setActiveTab] = useState<"beauty" | "coach" | "suggester" | "chat">("beauty");
  
  // Custom states for each tab
  // 1. Skincare Advisor
  const [skinInput, setSkinInput] = useState("");
  const [skinOutput, setSkinOutput] = useState("");
  const [skinLoading, setSkinLoading] = useState(false);

  // 2. Fitness Coach
  const [coachInput, setCoachInput] = useState("");
  const [coachOutput, setCoachOutput] = useState("");
  const [coachLoading, setCoachLoading] = useState(false);

  // 3. Treatment Suggester State
  const [skinType, setSkinType] = useState("normal");
  const [skinSensitivity, setSkinSensitivity] = useState("medium");
  const [fitnessGoal, setFitnessGoal] = useState("weight-loss");
  const [treatmentOutput, setTreatmentOutput] = useState("");
  const [suggesterLoading, setSuggesterLoading] = useState(false);

  // 4. Chat Assistant
  const [chatInput, setChatInput] = useState("");
  const [chatHistory, setChatHistory] = useState<Message[]>([
    {
      sender: "ai",
      text: "Hello! I am your Zara Digital Assistant. 🌸 How can I guide you on our Laser Hair Removal, Hydrafacials, private ladies gym packages, or Larkana studio directions today?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [chatLoading, setChatLoading] = useState(false);

  // Utility to handle API calls
  const queryAI = async (mode: string, prompt: string, context?: any) => {
    try {
      const response = await fetch("/api/ai/advisor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode, prompt, context })
      });
      const data = await response.json();
      return data.text || "I was unable to consult the servers at this time. Please check your network connection.";
    } catch (err) {
      console.error("AI fetch failed:", err);
      return "Unable to connect with AI servers. Showing fallback clinic guide. Please dial +92 333 7558600 directly to speak with Dr. Zara.";
    }
  };

  // Submit skincare inquiry
  const handleSkinSubmit = async (customPrompt?: string) => {
    const q = customPrompt || skinInput;
    if (!q.trim()) return;
    setSkinLoading(true);
    setSkinOutput("");
    const answer = await queryAI("beauty", q);
    setSkinOutput(answer);
    setSkinLoading(false);
  };

  // Submit fitness inquiry
  const handleFitnessSubmit = async (customPrompt?: string) => {
    const q = customPrompt || coachInput;
    if (!q.trim()) return;
    setCoachLoading(true);
    setCoachOutput("");
    const answer = await queryAI("coach", q);
    setCoachOutput(answer);
    setCoachLoading(false);
  };

  // Submit treatment combination suggestions
  const handleSuggesterSubmit = async () => {
    setSuggesterLoading(true);
    const complexPrompt = `Construct treatment blueprint for Skin Type: ${skinType}, Sensitivity: ${skinSensitivity}, and Primary Wellness Target: ${fitnessGoal}. Mention recommended laser treatments, facials, and toning workouts contextually.`;
    const answer = await queryAI("suggester", complexPrompt);
    setTreatmentOutput(answer);
    setSuggesterLoading(false);
  };

  // Submit dynamic chatbot assistant
  const handleChatSubmit = async () => {
    if (!chatInput.trim()) return;
    const userMsg = chatInput;
    setChatInput("");
    
    const newUserEntry: Message = {
      sender: "user",
      text: userMsg,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatHistory(prev => [...prev, newUserEntry]);
    setChatLoading(true);

    const answer = await queryAI("chat", userMsg, { history: chatHistory });
    
    const newAIEntry: Message = {
      sender: "ai",
      text: answer,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatHistory(prev => [...prev, newAIEntry]);
    setChatLoading(false);
  };

  return (
    <div className="bg-white dark:bg-luxury-charcoal rounded-3xl overflow-hidden shadow-2xl border border-gold/10 grid grid-cols-1 lg:grid-cols-12 min-h-[600px]">
      
      {/* Sidebar Navigation */}
      <div className="lg:col-span-4 bg-gray-50 dark:bg-black/50 p-6 flex flex-col gap-4 border-r border-gray-100 dark:border-gray-800">
        <div className="mb-4">
          <span className="text-xs font-display uppercase tracking-widest text-gold font-semibold">24/7 Virtual Studio Hub</span>
          <h3 className="text-xl font-serif font-semibold text-gray-900 dark:text-white mt-1">Zara's AI Concierge</h3>
          <p className="text-xs text-gray-400 mt-1">Select specialized digital coaches for customized prescriptions & diagnostics.</p>
        </div>

        {/* Navigation Tabs */}
        <button
          id="tab-beauty"
          onClick={() => setActiveTab("beauty")}
          className={`relative flex items-center gap-3 p-4 rounded-xl transition-all duration-300 text-left text-sm ${
            activeTab === "beauty"
              ? "bg-white dark:bg-luxury-charcoal text-rose-gold shadow-md border-l-4 border-rose-gold font-semibold"
              : "text-gray-500 hover:bg-white/50 dark:hover:bg-luxury-charcoal/20 hover:text-gray-800 dark:hover:text-gray-200"
          }`}
        >
          <Sparkles className="w-5 h-5 flex-shrink-0" />
          <div className="flex-grow">
            <div className="font-display">AI Beauty & Skin Advisor</div>
            <div className="text-[10px] text-gray-400 font-normal">Custom local dermal prescriptions</div>
          </div>
        </button>

        <button
          id="tab-coach"
          onClick={() => setActiveTab("coach")}
          className={`relative flex items-center gap-3 p-4 rounded-xl transition-all duration-300 text-left text-sm ${
            activeTab === "coach"
              ? "bg-white dark:bg-luxury-charcoal text-gold shadow-md border-l-4 border-gold font-semibold"
              : "text-gray-500 hover:bg-white/50 dark:hover:bg-luxury-charcoal/20 hover:text-gray-800 dark:hover:text-gray-200"
          }`}
        >
          <Dumbbell className="w-5 h-5 flex-shrink-0" />
          <div className="flex-grow">
            <div className="font-display">AI Fitness & Diet Coach</div>
            <div className="text-[10px] text-gray-400 font-normal">Personal training & nutrition scripts</div>
          </div>
        </button>

        <button
          id="tab-suggester"
          onClick={() => setActiveTab("suggester")}
          className={`relative flex items-center gap-3 p-4 rounded-xl transition-all duration-300 text-left text-sm ${
            activeTab === "suggester"
              ? "bg-white dark:bg-luxury-charcoal text-indigo-500 shadow-md border-l-4 border-indigo-500 font-semibold"
              : "text-gray-500 hover:bg-white/50 dark:hover:bg-luxury-charcoal/20 hover:text-gray-800 dark:hover:text-gray-200"
          }`}
        >
          <Compass className="w-5 h-5 flex-shrink-0" />
          <div className="flex-grow">
            <div className="font-display">Smart Skin Assessment</div>
            <div className="text-[10px] text-gray-400 font-normal">Combinational treatment suggests</div>
          </div>
        </button>

        <button
          id="tab-chat"
          onClick={() => setActiveTab("chat")}
          className={`relative flex items-center gap-3 p-4 rounded-xl transition-all duration-300 text-left text-sm ${
            activeTab === "chat"
              ? "bg-white dark:bg-luxury-charcoal text-teal-600 dark:text-teal-400 shadow-md border-l-4 border-teal-500 font-semibold"
              : "text-gray-500 hover:bg-white/50 dark:hover:bg-luxury-charcoal/20 hover:text-gray-800 dark:hover:text-gray-200"
          }`}
        >
          <MessageSquare className="w-5 h-5 flex-shrink-0" />
          <div className="flex-grow">
            <div className="font-display">Appointment Assistant</div>
            <div className="text-[10px] text-gray-400 font-normal">Quick answers, FAQ, hours & location</div>
          </div>
        </button>
      </div>

      {/* Main Console Content */}
      <div className="lg:col-span-8 p-6 md:p-8 flex flex-col justify-between">
        
        {/* TAB 1: AI BEAUTY & SKINCARE ADVISOR */}
        {activeTab === "beauty" && (
          <div className="flex flex-col h-full justify-between">
            <div>
              <div className="flex items-center gap-2 mb-4 bg-rose-gold/10 text-rose-gold font-semibold font-display px-3 py-1 rounded-full text-xs w-max">
                <Sparkles className="w-3.5 h-3.5" /> Dr. Zara's Skin Care Advisor
              </div>
              <h4 className="text-2xl font-serif text-gray-900 dark:text-white font-semibold">Instant Smart Skin Prescription</h4>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Write your skin concerns below or select a quick starter analysis.</p>

              {/* Quick Starters */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-4">
                <button
                  id="starters-sun"
                  onClick={() => {
                    setSkinInput("How can I clear dark sun tanning and pigmentation caused by Larkana summer heat?");
                    handleSkinSubmit("How can I clear dark sun tanning and pigmentation caused by Larkana summer heat?");
                  }}
                  className="p-3 text-left bg-gray-50 dark:bg-black/40 text-xs text-gray-600 dark:text-gray-300 rounded-xl hover:bg-gold/10 hover:border-gold border border-transparent transition-all"
                >
                  🥵 Red Larkana Sun Tan & Dark Patches
                </button>
                <button
                  id="starters-hydra"
                  onClick={() => {
                    setSkinInput("What is the perfect bridal skincare timeline to get deep hydration before wedding?");
                    handleSkinSubmit("What is the perfect bridal skincare timeline to get deep hydration before wedding?");
                  }}
                  className="p-3 text-left bg-gray-50 dark:bg-black/40 text-xs text-gray-600 dark:text-gray-300 rounded-xl hover:bg-gold/10 hover:border-gold border border-transparent transition-all"
                >
                  👰 Bridal Glowing Skincare Timeline
                </button>
                <button
                  id="starters-acne"
                  onClick={() => {
                    setSkinInput("Tell me about Acne Scar Laser Thermo-Erasing. Is there any pain or side effects?");
                    handleSkinSubmit("Tell me about Acne Scar Laser Thermo-Erasing. Is there any pain or side effects?");
                  }}
                  className="p-3 text-left bg-gray-50 dark:bg-black/40 text-xs text-gray-600 dark:text-gray-300 rounded-xl hover:bg-gold/10 hover:border-gold border border-transparent transition-all"
                >
                  🩹 Acne Scars Laser Removal & Pain Factor
                </button>
                <button
                  id="starters-gold"
                  onClick={() => {
                    setSkinInput("Which treatment should I choose: Laser Hydrafacial or Deep Cleansing facial?");
                    handleSkinSubmit("Which treatment should I choose: Laser Hydrafacial or Deep Cleansing facial?");
                  }}
                  className="p-3 text-left bg-gray-50 dark:bg-black/40 text-xs text-gray-600 dark:text-gray-300 rounded-xl hover:bg-gold/10 hover:border-gold border border-transparent transition-all"
                >
                  ✨ Hydrafacial vs Deep Cleansing Facial comparison
                </button>
              </div>

              {/* Output block */}
              {skinLoading && (
                <div className="mt-6 p-6 bg-gray-50 dark:bg-black/30 rounded-2xl flex items-center justify-center gap-3 animate-pulse border border-gold/10 min-h-[150px]">
                  <RefreshCw className="w-5 h-5 animate-spin text-rose-gold" />
                  <span className="text-xs font-display text-gray-500">Dr. Zara's Skin AI formulating custom prescription...</span>
                </div>
              )}

              {skinOutput && (
                <div className="mt-6 p-6 bg-rose-light/50 dark:bg-luxury-dark rounded-2xl border border-rose-gold/20 prose dark:prose-invert max-w-none text-sm leading-relaxed max-h-[300px] overflow-y-auto">
                  <div className="text-gray-800 dark:text-gray-200 whitespace-pre-line text-sm leading-relaxed font-sans font-normal">
                    {skinOutput}
                  </div>
                </div>
              )}
            </div>

            {/* Input field */}
            <div className="mt-6 flex gap-2">
              <input
                id="input-skin"
                type="text"
                placeholder="Ask Dr. Zara's Skin AI anything..."
                value={skinInput}
                onChange={(e) => setSkinInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSkinSubmit()}
                className="flex-grow p-4 text-sm bg-gray-50 dark:bg-black/30 border border-gray-100 dark:border-gray-800 rounded-xl focus:outline-none focus:border-rose-gold text-gray-800 dark:text-white"
              />
              <button
                id="btn-skin-ask"
                onClick={() => handleSkinSubmit()}
                className="bg-rose-gold text-white px-5 rounded-xl hover:bg-rose-gold/90 transition-all font-display text-xs font-medium flex items-center gap-2"
              >
                <Send className="w-4 h-4" /> Consult
              </button>
            </div>
          </div>
        )}

        {/* TAB 2: AI FITNESS & DIET COACH */}
        {activeTab === "coach" && (
          <div className="flex flex-col h-full justify-between">
            <div>
              <div className="flex items-center gap-2 mb-4 bg-gold/10 text-gold-dark font-semibold font-display px-3 py-1 rounded-full text-xs w-max">
                <Dumbbell className="w-3.5 h-3.5" /> Zara's Elite Fitness Coach
              </div>
              <h4 className="text-2xl font-serif text-gray-900 dark:text-white font-semibold">Personalized Fitness & Diet Blueprints</h4>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Design localized metabolic and physical recovery meal blocks with Zara's Coach.</p>

              {/* Quick Starters */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-4">
                <button
                  id="starters-lose"
                  onClick={() => {
                    setCoachInput("Construct a Pakistani high protein fat loss diet plan avoiding oily samosas, featuring local options.");
                    handleFitnessSubmit("Construct a Pakistani high protein fat loss diet plan avoiding oily samosas, featuring local options.");
                  }}
                  className="p-3 text-left bg-gray-50 dark:bg-black/40 text-xs text-gray-600 dark:text-gray-300 rounded-xl hover:bg-gold/10 hover:border-gold border border-transparent transition-all"
                >
                  🥗 High-Protein Fat Loss Meal Diet Plan
                </button>
                <button
                  id="starters-ladies"
                  onClick={() => {
                    setCoachInput("What ladies fitness toning workouts are safe for beginners to firm stomach and thighs?");
                    handleFitnessSubmit("What ladies fitness toning workouts are safe for beginners to firm stomach and thighs?");
                  }}
                  className="p-3 text-left bg-gray-50 dark:bg-black/40 text-xs text-gray-600 dark:text-gray-300 rounded-xl hover:bg-gold/10 hover:border-gold border border-transparent transition-all"
                >
                  💪 Ladies-Only Stomach & Hip Toning Routines
                </button>
                <button
                  id="starters-cardio"
                  onClick={() => {
                    setCoachInput("Design a 20-minute metabolic HIIT conditioning cardio circuit requiring no weight machines.");
                    handleFitnessSubmit("Design a 20-minute metabolic HIIT conditioning cardio circuit requiring no weight machines.");
                  }}
                  className="p-3 text-left bg-gray-50 dark:bg-black/40 text-xs text-gray-600 dark:text-gray-300 rounded-xl hover:bg-gold/10 hover:border-gold border border-transparent transition-all"
                >
                  ⚡ HIIT Cardio Bodyweight Blast Circuit
                </button>
                <button
                  id="starters-belly"
                  onClick={() => {
                    setCoachInput("How can I tracking body fat index effectively and stay motivated weekly?");
                    handleFitnessSubmit("How can I tracking body fat index effectively and stay motivated weekly?");
                  }}
                  className="p-3 text-left bg-gray-50 dark:bg-black/40 text-xs text-gray-600 dark:text-gray-300 rounded-xl hover:bg-gold/10 hover:border-gold border border-transparent transition-all"
                >
                  📊 Fat-Burn Metrics & Weekly Calibration
                </button>
              </div>

              {/* Output block */}
              {coachLoading && (
                <div className="mt-6 p-6 bg-gray-50 dark:bg-black/30 rounded-2xl flex items-center justify-center gap-3 animate-pulse border border-gold/10 min-h-[150px]">
                  <RefreshCw className="w-5 h-5 animate-spin text-gold" />
                  <span className="text-xs font-display text-gray-500">Coach building custom fitness metabolism logs...</span>
                </div>
              )}

              {coachOutput && (
                <div className="mt-6 p-6 bg-gold-light/50 dark:bg-luxury-dark rounded-2xl border border-gold/20 prose dark:prose-invert max-w-none text-sm leading-relaxed max-h-[300px] overflow-y-auto">
                  <div className="text-gray-800 dark:text-gray-200 whitespace-pre-line text-sm leading-relaxed font-sans font-normal">
                    {coachOutput}
                  </div>
                </div>
              )}
            </div>

            {/* Input field */}
            <div className="mt-6 flex gap-2">
              <input
                id="input-coach"
                type="text"
                placeholder="Ask Zara's Fitness Coach anything..."
                value={coachInput}
                onChange={(e) => setCoachInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleFitnessSubmit()}
                className="flex-grow p-4 text-sm bg-gray-50 dark:bg-black/30 border border-gray-100 dark:border-gray-800 rounded-xl focus:outline-none focus:border-gold text-gray-800 dark:text-white"
              />
              <button
                id="btn-coach-ask"
                onClick={() => handleFitnessSubmit()}
                className="bg-gold text-white px-5 rounded-xl hover:bg-gold-dark transition-all font-display text-xs font-medium flex items-center gap-2"
              >
                <Send className="w-4 h-4" /> Plan
              </button>
            </div>
          </div>
        )}

        {/* TAB 3: TREATMENT SUGGESTER (Skin/Body Assessment Calculator) */}
        {activeTab === "suggester" && (
          <div className="flex flex-col h-full justify-between">
            <div className="h-full overflow-y-auto max-h-[480px] pr-2">
              <div className="flex items-center gap-2 mb-4 bg-indigo-500/10 text-indigo-500 font-semibold font-display px-3 py-1 rounded-full text-xs w-max">
                <Compass className="w-3.5 h-3.5" /> Combinational Treatment Suggester
              </div>
              <h4 className="text-2xl font-serif text-gray-900 dark:text-white font-semibold">Smart Laser & Fitness Evaluator</h4>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Select your primary parameters below to generate a tailored wellness blueprint.</p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                <div>
                  <label className="text-xs font-display font-medium text-gray-600 dark:text-gray-300 block mb-2">Skin Condition / Type</label>
                  <select
                    id="select-skin-type"
                    value={skinType}
                    onChange={(e) => setSkinType(e.target.value)}
                    className="w-full p-3 text-xs bg-gray-50 dark:bg-black/40 border border-gray-100 dark:border-gray-800 rounded-xl focus:outline-none text-gray-800 dark:text-white"
                  >
                    <option value="dry-damaged">Dry & Sun-damaged</option>
                    <option value="oily-acne-prone">Oily & Acne Prone</option>
                    <option value="normal-pigmented">Normal but Hyperpigmented</option>
                    <option value="fine-lines">Anti-aging (Fine Lines & Creases)</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-display font-medium text-gray-600 dark:text-gray-300 block mb-2">Skin Sensitivity Level</label>
                  <select
                    id="select-sensitivity"
                    value={skinSensitivity}
                    onChange={(e) => setSkinSensitivity(e.target.value)}
                    className="w-full p-3 text-xs bg-gray-50 dark:bg-black/40 border border-gray-100 dark:border-gray-800 rounded-xl focus:outline-none text-gray-800 dark:text-white"
                  >
                    <option value="low">Low (Hardy Skin)</option>
                    <option value="medium">Medium (Regular Conditions)</option>
                    <option value="high">High (Easily Sun-burned)</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-display font-medium text-gray-600 dark:text-gray-300 block mb-2">Primary Fitness Target</label>
                  <select
                    id="select-fit-goal"
                    value={fitnessGoal}
                    onChange={(e) => setFitnessGoal(e.target.value)}
                    className="w-full p-3 text-xs bg-gray-50 dark:bg-black/40 border border-gray-100 dark:border-gray-800 rounded-xl focus:outline-none text-gray-800 dark:text-white"
                  >
                    <option value="weight-loss">Weight Loss & Slimming</option>
                    <option value="body-toning">Ladies Muscle Firming & Toning</option>
                    <option value="bride-prep">Complete Bridal Transformation</option>
                    <option value="cardio">Cardiovascular Endurance</option>
                  </select>
                </div>
              </div>

              <button
                id="btn-calculate-blueprint"
                onClick={handleSuggesterSubmit}
                className="mt-6 w-full py-3 bg-indigo-600 text-white font-display text-xs font-semibold rounded-xl hover:bg-indigo-700 transition"
              >
                Generate Treatment Blueprint 📋
              </button>

              {suggesterLoading && (
                <div className="mt-6 p-6 bg-gray-50 dark:bg-black/30 rounded-2xl flex items-center justify-center gap-3 animate-pulse border border-gold/10">
                  <RefreshCw className="w-5 h-5 animate-spin text-indigo-500" />
                  <span className="text-xs font-display text-gray-500">Formulating optimum laser beauty schedule...</span>
                </div>
              )}

              {treatmentOutput && (
                <div className="mt-6 p-6 bg-indigo-50/50 dark:bg-luxury-dark rounded-2xl border border-indigo-200 prose dark:prose-invert max-w-none text-sm leading-relaxed whitespace-pre-line font-sans font-normal text-gray-800 dark:text-gray-200">
                  {treatmentOutput}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 4: CHATBOT APPOINTMENT & FAQ ASSISTANT */}
        {activeTab === "chat" && (
          <div className="flex flex-col h-[500px] justify-between">
            {/* Chat Messages Panel */}
            <div className="flex-grow overflow-y-auto mb-4 border border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-black/20 rounded-2xl p-4 flex flex-col gap-3">
              {chatHistory.map((m, index) => (
                <div
                  key={index}
                  className={`flex flex-col max-w-[85%] ${
                    m.sender === "user" ? "self-end items-end" : "self-start items-start"
                  }`}
                >
                  <div
                    className={`p-3.5 rounded-2xl text-xs leading-relaxed font-sans ${
                      m.sender === "user"
                        ? "bg-teal-600 text-white rounded-tr-none"
                        : "bg-white dark:bg-luxury-charcoal text-gray-800 dark:text-gray-100 border border-gold/10 rounded-tl-none shadow-sm"
                    }`}
                  >
                    {m.text}
                  </div>
                  <span className="text-[10px] text-gray-400 mt-1 px-1">{m.timestamp}</span>
                </div>
              ))}
              
              {chatLoading && (
                <div className="self-start bg-white dark:bg-luxury-charcoal p-3.5 rounded-2xl border border-gold/10 flex items-center gap-2 text-xs text-gray-500 animate-pulse">
                  <div className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-bounce"></div>
                  <div className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-bounce [animation-delay:0.2s]"></div>
                  <div className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-bounce [animation-delay:0.4s]"></div>
                  <span>Assistant is thinking...</span>
                </div>
              )}
            </div>

            {/* Chat Input Field */}
            <div className="flex gap-2">
              <input
                id="input-chat"
                type="text"
                placeholder="How do I book? What are your hours?..."
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleChatSubmit()}
                className="flex-grow p-4 text-sm bg-gray-50 dark:bg-black/30 border border-gray-100 dark:border-gray-800 rounded-xl focus:outline-none focus:border-teal-500 text-gray-800 dark:text-white"
              />
              <button
                id="btn-chat-send"
                onClick={handleChatSubmit}
                className="bg-teal-600 text-white px-5 rounded-xl hover:bg-teal-700 transition-all font-display text-xs font-medium flex items-center gap-2"
              >
                <Send className="w-4 h-4" /> Send
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
