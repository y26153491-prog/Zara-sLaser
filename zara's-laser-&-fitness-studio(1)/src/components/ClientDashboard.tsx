import React, { useState, useEffect } from "react";
import { User, Award, QrCode, ClipboardList, BookOpen, Gift, ChevronRight, CheckCircle, Flame } from "lucide-react";
import { UserProfile, Appointment } from "../types";

export function ClientDashboard() {
  const [phone, setPhone] = useState("");
  const [profileName, setProfileName] = useState("");
  const [searchTriggered, setSearchTriggered] = useState(false);
  const [loading, setLoading] = useState(false);
  
  // Loaded user states
  const [currentProfile, setCurrentProfile] = useState<UserProfile | null>(null);
  const [userAppointments, setUserAppointments] = useState<Appointment[]>([]);

  // Trackers States
  const [weightKg, setWeightKg] = useState("");
  const [waistCm, setWaistCm] = useState("");
  const [skinRating, setSkinRating] = useState("7");
  const [notations, setNotations] = useState("");
  const [trackerSuccess, setTrackerSuccess] = useState("");

  // Referral states
  const [refCode, setRefCode] = useState("");
  const [refSuccess, setRefSuccess] = useState("");
  const [refError, setRefError] = useState("");

  // Handle Lookup
  const handleLookup = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!phone.trim()) return;

    setLoading(true);
    setSearchTriggered(true);
    setTrackerSuccess("");
    setRefSuccess("");
    setRefError("");

    try {
      const res = await fetch("/api/profile/lookup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: phone.trim(), clientName: profileName.trim() })
      });
      const data = await res.json();
      if (res.ok) {
        setCurrentProfile(data.profile);
        setUserAppointments(data.appointments || []);
      }
    } catch (err) {
      console.error("Profile lookup fail:", err);
    } finally {
      setLoading(false);
    }
  };

  // Handle Progress Tracker Post
  const handleTrackerSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentProfile) return;

    try {
      const res = await fetch("/api/profile/update-progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phone: currentProfile.phone,
          weightKg,
          waistCm,
          skinClearanceRating: skinRating,
          notations
        })
      });
      const data = await res.json();
      if (res.ok) {
        setCurrentProfile(data.profile);
        setWeightKg("");
        setWaistCm("");
        setNotations("");
        setTrackerSuccess("Progress point logged successfully! Check your new bonus loyalty points! 🎉");
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Handle referral coupon submit
  const handleReferralSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentProfile || !refCode.trim()) return;

    setRefSuccess("");
    setRefError("");

    try {
      const res = await fetch("/api/profile/referral", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phone: currentProfile.phone,
          referCode: refCode.trim()
        })
      });
      const data = await res.json();
      if (res.ok) {
        setRefSuccess(`Referral coupon matched! You received ${data.bonusEarned} Points. Referrer: ${data.referrerName}! ⭐`);
        // update profile block
        if (currentProfile) {
          setCurrentProfile(prev => prev ? {
            ...prev,
            loyaltyPoints: data.newPoints
          } : null);
        }
        setRefCode("");
      } else {
        setRefError(data.error || "Coupon matching failed.");
      }
    } catch (err) {
      setRefError("Network error matching code.");
    }
  };

  // Auto look up Sana's profile if user clicks demo
  const handleDemoLookup = (demoPhone: string) => {
    setPhone(demoPhone);
    setProfileName("Zara Khan");
    // trigger
    setTimeout(() => {
      const btn = document.getElementById("lookup-submit-btn");
      if (btn) btn.click();
    }, 100);
  };

  return (
    <div className="bg-white dark:bg-luxury-charcoal rounded-3xl overflow-hidden shadow-2xl border border-gold/10 p-6 md:p-8">
      
      {/* 1. If not logged in / looked up */}
      {!currentProfile ? (
        <div className="max-w-xl mx-auto text-center py-8">
          <Award className="w-16 h-16 text-gold mx-auto animate-bounce mb-4" />
          <h3 className="text-3xl font-serif text-gray-900 dark:text-white font-semibold">Your Digital Wellness Account</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
            Enter your name & phone number to instantly access your active booking schedules, check loyalty tiers, log health parameters, and share high discount codes.
          </p>

          <form onSubmit={handleLookup} className="mt-8 flex flex-col gap-3">
            <input
              id="input-login-name"
              type="text"
              placeholder="Your Full Name (For New Sign-Up)"
              value={profileName}
              onChange={(e) => setProfileName(e.target.value)}
              className="p-4 rounded-xl border border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-black/30 focus:outline-none focus:border-gold text-sm text-gray-800 dark:text-white"
            />
            <div className="flex gap-2">
              <input
                id="input-login-phone"
                type="tel"
                placeholder="Mobile Number (e.g. 03337558600)"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                className="flex-grow p-4 rounded-xl border border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-black/30 focus:outline-none focus:border-gold text-sm text-gray-800 dark:text-white"
              />
              <button
                id="lookup-submit-btn"
                type="submit"
                disabled={loading}
                className="bg-[#1A1A1A] hover:bg-[#B76E79] dark:bg-[#B76E79] dark:hover:bg-[#FAF7F6] dark:hover:text-[#1A1A1A] text-white px-6 font-display text-sm font-semibold rounded-xl transition flex items-center gap-2"
              >
                {loading ? "Searching..." : "Access Hub"}
              </button>
            </div>
          </form>

          {/* Quick Demo links */}
          <div className="mt-8 pt-6 border-t border-gray-100 dark:border-gray-800">
            <span className="text-xs text-gray-400 block mb-3">Or click below to inspect a pre-loaded Gold Member demo portfolio:</span>
            <div className="flex justify-center gap-2 flex-wrap">
              <button
                id="demo-profile"
                onClick={() => handleDemoLookup("03337558600")}
                className="p-3 bg-gold-light/40 hover:bg-gold/10 border border-gold/20 rounded-xl text-xs text-gold-dark font-medium transition cursor-pointer"
              >
                👑 Zara Khan's Portfolio (0333-7558600)
              </button>
              <button
                id="demo-profile-b"
                onClick={() => handleDemoLookup("03001234567")}
                className="p-3 bg-rose-light hover:bg-rose-dim border border-rose-gold/20 rounded-xl text-xs font-medium text-rose-gold transition cursor-pointer"
              >
                🌸 Alizah Shah's Portfolio (0300-1234567)
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* 2. Logged-in profile view */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Header info */}
          <div className="lg:col-span-12 flex flex-col md:flex-row justify-between items-start md:items-center pb-6 border-b border-gray-100 dark:border-gray-800">
            <div>
              <span className="text-xs font-display uppercase tracking-wider text-rose-gold font-semibold bg-rose-gold/10 px-3 py-1 rounded-full">
                {currentProfile.tier} Member
              </span>
              <h3 className="text-3xl font-serif text-gray-900 dark:text-white font-semibold mt-2">
                Hello, {currentProfile.name}
              </h3>
              <p className="text-xs text-gray-400 mt-0.5">Verified Profile Contact: {currentProfile.phone}</p>
            </div>
            
            <button
              id="btn-logout"
              onClick={() => {
                setCurrentProfile(null);
                setSearchTriggered(false);
              }}
              className="mt-4 md:mt-0 text-xs text-gray-400 hover:text-gray-900 dark:hover:text-white font-display uppercase tracking-widest border border-gray-100 dark:border-gray-800 px-4 py-2 rounded-lg"
            >
              Log Out
            </button>
          </div>

          {/* Left Column: Virtual QC Member Card and Referrals */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* LUXURY GOLD MEMBER CARD */}
            <div className="relative bg-gradient-to-br from-luxury-charcoal via-gray-950 to-luxury-charcoal rounded-3xl p-6 text-white border border-gold/30 shadow-2xl overflow-hidden min-h-[220px] flex flex-col justify-between">
              {/* Card Pattern details */}
              <div className="absolute right-0 top-0 w-24 h-24 bg-gold/10 rounded-full blur-2xl"></div>
              
              <div className="flex justify-between items-start relative z-10">
                <div>
                  <h4 className="text-amber-100 font-serif font-semibold tracking-wide">ZARA STUDIO</h4>
                  <p className="text-[10px] text-gold uppercase tracking-widest mt-0.5">VIP Club Card</p>
                </div>
                <div className="bg-gold/20 p-2 rounded-lg border border-gold/40">
                  <QrCode className="w-6 h-6 text-gold" />
                </div>
              </div>

              {/* Points status bar */}
              <div className="my-6 relative z-10">
                <div className="flex justify-between items-end mb-1">
                  <span className="text-xs text-gray-400">Royale Reward Balance</span>
                  <span className="text-xl font-mono font-bold text-gold">{currentProfile.loyaltyPoints} PTS</span>
                </div>
                {/* Visual Progress bar */}
                <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-gold to-rose-gold h-full rounded-full"
                    style={{ width: `${Math.min(100, (currentProfile.loyaltyPoints / 2000) * 100)}%` }}
                  ></div>
                </div>
                <div className="flex justify-between text-[9px] text-gray-500 mt-1">
                  <span>Bronze</span>
                  <span>Silver (500)</span>
                  <span>Gold (1000)</span>
                  <span>VIP (1500)</span>
                </div>
              </div>

              {/* QR Code trigger & Meta */}
              <div className="flex justify-between items-center relative z-10 border-t border-white/5 pt-3 text-[11px] text-gray-400">
                <div>
                  <div className="text-[9px] uppercase tracking-widest text-gray-500">Member Reference Code</div>
                  <div className="font-mono text-amber-100 font-semibold">{currentProfile.referralCode}</div>
                </div>
                <span className="text-[10px] text-gold italic">{currentProfile.tier} Class Status</span>
              </div>
            </div>

            {/* REFERRAL SYSTEM */}
            <div className="bg-gray-50 dark:bg-black/30 p-6 rounded-2xl border border-gray-100 dark:border-gray-800">
              <div className="flex gap-3 mb-4">
                <Gift className="w-8 h-8 text-rose-gold flex-shrink-0" />
                <div>
                  <h4 className="text-sm font-display font-bold text-gray-900 dark:text-white">Give 250, Get 500 Referral Program 🎁</h4>
                  <p className="text-xs text-gray-400 mt-1">
                    When a friend joins fitness or books a laser session using your code, they get **250 bonus points** instantly, and you get **500 points** in your wallet!
                  </p>
                </div>
              </div>

              {/* Share Code row */}
              <div className="bg-white dark:bg-luxury-charcoal p-3.5 rounded-xl border border-gold/10 flex justify-between items-center mb-4">
                <div>
                  <span className="text-[9px] uppercase text-gray-500 block">Your codes to share</span>
                  <span className="text-sm font-mono font-bold text-gold">{currentProfile.referralCode}</span>
                </div>
                <button
                  id="btn-copy-code"
                  onClick={() => {
                    navigator.clipboard.writeText(currentProfile.referralCode);
                    alert(`Referral code ${currentProfile.referralCode} copied into clipboard!`);
                  }}
                  className="bg-gold/10 hover:bg-gold/20 text-gold text-xs px-3 py-1.5 rounded-lg transition"
                >
                  Copy Link
                </button>
              </div>

              {/* Submit someone else's code */}
              <form onSubmit={handleReferralSubmit} className="flex gap-2">
                <input
                  id="input-refer-code"
                  type="text"
                  placeholder="Paste Friend's Referral Code"
                  value={refCode}
                  onChange={(e) => setRefCode(e.target.value)}
                  className="p-3 text-xs flex-grow bg-white dark:bg-luxury-charcoal border border-gray-100 dark:border-gray-800 rounded-xl focus:outline-none focus:border-rose-gold uppercase font-mono text-gray-800 dark:text-white"
                />
                <button
                  id="btn-redeem-referral text-xs"
                  type="submit"
                  className="bg-rose-gold text-white hover:bg-rose-gold/90 px-4 text-xs font-semibold rounded-xl font-display transition"
                >
                  Redeem
                </button>
              </form>

              {refSuccess && <p className="text-xs text-emerald-500 mt-2 font-medium">{refSuccess}</p>}
              {refError && <p className="text-xs text-red-500 mt-2 font-medium">{refError}</p>}
            </div>

          </div>

          {/* Right Column: Sessions, Progress, and logs */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            
            {/* ACTIVE SESSIONS & APPOINTMENTS */}
            <div className="bg-gray-50 dark:bg-black/30 p-6 rounded-2xl border border-gray-100 dark:border-gray-800">
              <h4 className="flex items-center gap-2 font-serif font-semibold text-gray-900 dark:text-white mb-4">
                <ClipboardList className="w-5 h-5 text-gold" /> Active Sessions & Scheduling Logs
              </h4>

              {userAppointments.length === 0 ? (
                <div className="text-center py-6 bg-white dark:bg-luxury-charcoal rounded-xl border border-dashed border-gray-100 dark:border-gray-800">
                  <p className="text-xs text-gray-400">No active bookings found. Visit the Booking suite above to schedule a session and claim reward points!</p>
                </div>
              ) : (
                <div className="flex flex-col gap-2">
                  {userAppointments.map((a) => (
                    <div
                      key={a.id}
                      className="p-4 bg-white dark:bg-luxury-charcoal rounded-xl border border-gold/5 flex justify-between items-center shadow-sm"
                    >
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className={`w-2 h-2 rounded-full ${
                            a.status === "confirmed" ? "bg-emerald-500" : "bg-amber-400"
                          }`}></span>
                          <span className="text-xs font-medium text-gray-800 dark:text-white font-display">
                            {a.serviceName}
                          </span>
                        </div>
                        <p className="text-[10px] text-gray-400 mt-1">
                          📅 Scheduled: {new Date(a.dateTime).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}
                        </p>
                        {a.isVirtualConsultation && (
                          <span className="text-[9px] bg-sky-500/10 text-sky-500 px-1.5 py-0.5 rounded-full mt-1 inline-block">
                            Virtual Consultation Event
                          </span>
                        )}
                      </div>
                      <span className="text-xs uppercase font-display tracking-wider text-gold-dark font-medium">
                        {a.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* PERSONAL TRAINING & SKIN TRACKING PROGRESS JOURNAL */}
            <div className="bg-gray-50 dark:bg-black/30 p-6 rounded-2xl border border-gray-100 dark:border-gray-800">
              <h4 className="flex items-center gap-2 font-serif font-semibold text-gray-900 dark:text-white mb-1">
                <Flame className="w-5 h-5 text-rose-gold" /> Transformation & Wellness Logbook
              </h4>
              <p className="text-xs text-gray-400 mb-4">Log weight loss, skin ratings, or notes to track your studio progression.</p>

              {/* Log new indicator form */}
              <form onSubmit={handleTrackerSubmit} className="bg-white dark:bg-luxury-charcoal p-4 rounded-xl border border-gold/5 flex flex-col gap-3 mb-6">
                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <span className="text-[10px] text-gray-400 block mb-1">Weight (kg)</span>
                    <input
                      id="input-log-weight"
                      type="number"
                      step="0.1"
                      placeholder="e.g. 68.5"
                      value={weightKg}
                      onChange={(e) => setWeightKg(e.target.value)}
                      className="w-full p-2.5 text-xs bg-gray-50 dark:bg-black/30 border border-gray-100 dark:border-gray-800 rounded-lg text-gray-800 dark:text-white"
                    />
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-400 block mb-1">Waist size (cm)</span>
                    <input
                      id="input-log-waist"
                      type="number"
                      step="0.5"
                      placeholder="e.g. 80"
                      value={waistCm}
                      onChange={(e) => setWaistCm(e.target.value)}
                      className="w-full p-2.5 text-xs bg-gray-50 dark:bg-black/30 border border-gray-100 dark:border-gray-800 rounded-lg text-gray-800 dark:text-white"
                    />
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-400 block mb-1">Skin Clear Index</span>
                    <select
                      id="input-log-skin"
                      value={skinRating}
                      onChange={(e) => setSkinRating(e.target.value)}
                      className="w-full p-2.5 text-xs bg-gray-50 dark:bg-black/30 border border-gray-100 dark:border-gray-800 rounded-lg text-gray-800 dark:text-white"
                    >
                      <option value="10">10 (Flawless Glow)</option>
                      <option value="9">9 (Brightened Base)</option>
                      <option value="8">8 (Faded Pigmentation)</option>
                      <option value="7">7 (Recovering Skin)</option>
                      <option value="6">6 (Moderate Acne)</option>
                      <option value="5">5 (Tanned / Sensitive)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <span className="text-[10px] text-gray-400 block mb-1">Notes & Progress Highlights</span>
                  <input
                    id="input-log-notes"
                    type="text"
                    placeholder="e.g. Felt great during cardio. Acne scar pigmentation fading."
                    value={notations}
                    onChange={(e) => setNotations(e.target.value)}
                    className="w-full p-2.5 text-xs bg-gray-50 dark:bg-black/30 border border-gray-100 dark:border-gray-800 rounded-lg text-gray-800 dark:text-white"
                  />
                </div>

                <button
                  id="btn-log-progress"
                  type="submit"
                  className="py-2.5 bg-[#B76E79] hover:bg-[#1A1A1A] text-white font-display text-xs font-semibold rounded-lg hover:opacity-90 transition"
                >
                  Log Tracker Entry (+50 PTS)
                </button>
              </form>

              {trackerSuccess && <p className="text-xs text-emerald-500 mb-4 font-medium">{trackerSuccess}</p>}

              {/* Historic List */}
              <div className="flex flex-col gap-2 max-h-[170px] overflow-y-auto pr-2">
                {currentProfile.progressHistory.length === 0 ? (
                  <p className="text-center py-4 text-xs text-gray-400 font-serif">No tracking logs recorded yet. Start logging above!</p>
                ) : (
                  currentProfile.progressHistory.map((h, i) => (
                    <div
                      key={i}
                      className="p-3 bg-white dark:bg-luxury-charcoal rounded-xl border border-gray-50 dark:border-gray-900 flex justify-between gap-3 shadow-sm text-xs"
                    >
                      <div className="flex-grow">
                        <p className="text-gray-400 text-[10px]">{h.date}</p>
                        <p className="text-gray-800 dark:text-gray-200 mt-1 font-sans">{h.notations || h.notes}</p>
                      </div>
                      <div className="flex flex-col items-end gap-1 flex-shrink-0 text-[10px] text-amber-600 dark:text-gold">
                        {h.weightKg && <span>⚖️ {h.weightKg} kg</span>}
                        {h.waistCm && <span>📏 {h.waistCm} cm</span>}
                        {h.skinClearanceRating && <span>✨ Skin Clear: {h.skinClearanceRating}/10</span>}
                      </div>
                    </div>
                  ))
                )}
              </div>

            </div>

          </div>

        </div>
      )}

    </div>
  );
}
