import React, { useState } from "react";
import { SERVICES } from "../data";
import { Service } from "../types";
import { Calendar, Clock, Sparkles, User, Phone, FileText, CheckCircle2, ChevronRight } from "lucide-react";

interface AppointmentBookingProps {
  onBookingSuccess: (profilePhone: string) => void;
}

export function AppointmentBooking({ onBookingSuccess }: AppointmentBookingProps) {
  const [selectedCategory, setSelectedCategory] = useState<"laser" | "beauty" | "fitness" | "wellness">("laser");
  const [selectedService, setSelectedService] = useState<Service>(SERVICES[0]);
  const [clientName, setClientName] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [dateTime, setDateTime] = useState("");
  const [notes, setNotes] = useState("");
  const [isVirtual, setIsVirtual] = useState(false);
  
  // Submit state
  const [isLoading, setIsLoading] = useState(false);
  const [successApt, setSuccessApt] = useState<any | null>(null);

  // Filter services by active tab category
  const filteredServices = SERVICES.filter(s => s.category === selectedCategory);

  const handleBookSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName || !clientPhone || !dateTime) {
      alert("Please execute all necessary fields (Name, Phone, Appointment Date/Time).");
      return;
    }

    setIsLoading(true);
    setSuccessApt(null);

    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clientName: clientName.trim(),
          clientPhone: clientPhone.trim(),
          serviceId: selectedService.id,
          serviceName: selectedService.name,
          category: selectedService.category,
          dateTime,
          isVirtualConsultation: isVirtual,
          notes: notes.trim()
        })
      });
      const data = await res.json();
      if (res.ok) {
        setSuccessApt(data.appointment);
        // Reset states
        setNotes("");
        // Notify parent to potentially trigger dashboard updates
        if (onBookingSuccess) {
          onBookingSuccess(clientPhone.trim());
        }
      } else {
        alert(data.error || "Server error booking appointment.");
      }
    } catch (err) {
      console.error(err);
      alert("Network error. Standard booking failed.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white dark:bg-luxury-charcoal rounded-3xl overflow-hidden shadow-2xl border border-gold/10 p-6 md:p-8">
      
      {successApt ? (
        /* Success Screen */
        <div className="text-center py-12 max-w-md mx-auto">
          <div className="w-16 h-16 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <span className="text-xs font-display uppercase tracking-widest text-emerald-500 font-semibold bg-emerald-500/10 px-3 py-1 rounded-full">
            Reservation Confirmed
          </span>
          <h3 className="text-3xl font-serif text-gray-950 dark:text-white font-semibold mt-4">See You Soon!</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
            Your appointment has been registered in our Larkana clinic ledger. We have allocated **150 Loyalty Reward Points** to your profile!
          </p>

          <div className="bg-gray-50 dark:bg-black/40 border border-gray-100 dark:border-gray-800 p-5 rounded-2xl text-left flex flex-col gap-2.5 mt-6 mb-8 text-xs text-gray-700 dark:text-gray-300">
            <div className="flex justify-between border-b border-gray-100 dark:border-gray-800 pb-2">
              <span className="text-gray-400">Client Name:</span>
              <span className="font-semibold text-gray-900 dark:text-white">{successApt.clientName}</span>
            </div>
            <div className="flex justify-between border-b border-gray-100 dark:border-gray-800 pb-2">
              <span className="text-gray-400">Treatment:</span>
              <span className="font-semibold text-gray-900 dark:text-white">{successApt.serviceName}</span>
            </div>
            <div className="flex justify-between border-b border-gray-100 dark:border-gray-800 pb-2">
              <span className="text-gray-400">Date & Time:</span>
              <span className="font-semibold text-gray-900 dark:text-white">
                {new Date(successApt.dateTime).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}
              </span>
            </div>
            {successApt.isVirtualConsultation && (
              <div className="text-[10px] text-teal-600 font-semibold bg-teal-500/10 px-2 py-1 rounded-full text-center mt-1">
                Virtual pre-assessment Zoom invitation link is being auto-generated & sent via SMS.
              </div>
            )}
          </div>

          <button
            id="btn-book-another"
            onClick={() => {
              setSuccessApt(null);
            }}
            className="w-full py-4 bg-gold text-white font-display text-xs font-semibold rounded-xl hover:bg-gold-dark transition tracking-widest uppercase"
          >
            Book Another Treatment
          </button>
        </div>
      ) : (
        /* Form View */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left panel: Service selector */}
          <div className="lg:col-span-7">
            <span className="text-xs font-display uppercase tracking-wider text-rose-gold font-semibold">Step 1 — Pick A Therapy</span>
            <h3 className="text-3xl font-serif text-gray-900 dark:text-white font-semibold mt-1">Select Specialized Treatment</h3>
            <p className="text-sm text-gray-400 mt-1">Filter categories to discover targeted beauty and fitness paths.</p>

            {/* Category tabs */}
            <div className="flex gap-2 overflow-x-auto pb-2 mt-6">
              {(["laser", "beauty", "fitness", "wellness"] as const).map((cat) => (
                <button
                  key={cat}
                  id={`btn-cat-select-${cat}`}
                  onClick={() => {
                    setSelectedCategory(cat);
                    const listObj = SERVICES.filter(s => s.category === cat);
                    if (listObj.length > 0) setSelectedService(listObj[0]);
                  }}
                  className={`p-3 rounded-xl font-display text-xs font-semibold uppercase tracking-wider transition-all duration-200 ${
                    selectedCategory === cat
                      ? "bg-[#B76E79] text-white shadow-md shadow-[#B76E79]/20"
                      : "bg-[#FAF7F6] dark:bg-black/30 text-stone-500 hover:text-stone-800 dark:hover:text-gray-200 hover:bg-[#FDF2F0]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Service list items */}
            <div className="flex flex-col gap-3 mt-6 h-[290px] overflow-y-auto pr-2">
              {filteredServices.map((srv) => (
                <button
                  key={srv.id}
                  id={`btn-service-select-${srv.id}`}
                  onClick={() => setSelectedService(srv)}
                  className={`p-4 rounded-2xl text-left transition border ${
                    selectedService.id === srv.id
                      ? "border-gold bg-gold-light/40 dark:bg-gold/10"
                      : "border-gray-50 dark:border-gray-900 bg-gray-50/50 dark:bg-black/20 hover:border-gold/30"
                  }`}
                >
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <h4 className="text-sm font-display font-bold text-gray-900 dark:text-white">{srv.name}</h4>
                      <p className="text-xs text-gray-400 mt-1 line-clamp-2">{srv.description}</p>
                    </div>
                    <span className="text-xs font-mono font-bold text-gold-dark flex-shrink-0">{srv.price}</span>
                  </div>
                  
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {srv.benefits.slice(0, 2).map((b, idx) => (
                      <span key={idx} className="text-[9px] bg-white dark:bg-luxury-charcoal text-gray-500 dark:text-gray-400 border border-gray-100 dark:border-gray-800 px-2 py-0.5 rounded-full">
                        ✓ {b}
                      </span>
                    ))}
                    <span className="text-[9px] text-rose-gold bg-rose-light border border-rose-gold/15 px-2 py-0.5 rounded-full font-mono ml-auto">
                      🕒 {srv.duration}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Right panel: Scheduling inputs */}
          <div className="lg:col-span-5 bg-gray-50 dark:bg-black/30 p-6 rounded-3xl border border-gray-100 dark:border-gray-800 flex flex-col justify-between">
            <form onSubmit={handleBookSubmit} className="flex flex-col gap-4 h-full justify-between">
              
              <div>
                <span className="text-xs font-display uppercase tracking-wider text-rose-gold font-semibold">Step 2 — Client Details</span>
                <h4 className="text-xl font-serif text-gray-900 dark:text-white font-semibold mt-1">Schedule & Reserve</h4>

                <div className="flex flex-col gap-3.5 mt-6">
                  {/* Name field */}
                  <div className="relative">
                    <span className="absolute left-3 top-3.5 text-gray-400 text-sm">
                      <User className="w-4 h-4" />
                    </span>
                    <input
                      id="input-book-name"
                      type="text"
                      placeholder="Your Complete Name"
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      required
                      className="w-full pl-10 pr-4 py-3.5 bg-white dark:bg-luxury-charcoal border border-gray-100 dark:border-gray-800 rounded-xl focus:outline-none focus:border-gold text-xs text-gray-800 dark:text-white"
                    />
                  </div>

                  {/* Phone field */}
                  <div className="relative">
                    <span className="absolute left-3 top-3.5 text-gray-400 text-sm">
                      <Phone className="w-4 h-4" />
                    </span>
                    <input
                      id="input-book-phone"
                      type="tel"
                      placeholder="WhatsApp Mobile (e.g. 03337558600)"
                      value={clientPhone}
                      onChange={(e) => setClientPhone(e.target.value)}
                      required
                      className="w-full pl-10 pr-4 py-3.5 bg-white dark:bg-luxury-charcoal border border-gray-100 dark:border-gray-800 rounded-xl focus:outline-none focus:border-gold text-xs text-gray-800 dark:text-white"
                    />
                  </div>

                  {/* Calendar / Date-time field */}
                  <div className="grid grid-cols-1 gap-2">
                    <span className="text-[10px] text-gray-400 uppercase tracking-widest font-display">Appointment Time Selector</span>
                    <input
                      id="input-book-datetime"
                      type="datetime-local"
                      value={dateTime}
                      onChange={(e) => setDateTime(e.target.value)}
                      required
                      className="w-full p-3 bg-white dark:bg-luxury-charcoal border border-gray-100 dark:border-gray-800 rounded-xl text-xs text-gray-800 dark:text-white focus:outline-none"
                    />
                  </div>

                  {/* Session notes */}
                  <textarea
                    id="input-book-notes"
                    placeholder="Specific requests, skincare concerns, or allergies..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows={2}
                    className="w-full p-3 bg-white dark:bg-luxury-charcoal border border-gray-100 dark:border-gray-800 rounded-xl focus:outline-none focus:border-gold text-xs text-gray-800 dark:text-white"
                  />

                  {/* Virtual check trigger */}
                  <label className="flex items-center gap-2.5 cursor-pointer select-none">
                    <input
                      id="input-book-virtual"
                      type="checkbox"
                      checked={isVirtual}
                      onChange={(e) => setIsVirtual(e.target.checked)}
                      className="w-4 h-4 rounded text-rose-gold focus:ring-rose-gold accent-gold"
                    />
                    <span className="text-[11px] text-gray-500 dark:text-gray-400">
                      Include **FREE pre-session Zoom consultations** with Dr. Zara.
                    </span>
                  </label>
                </div>
              </div>

              {/* Confirm submit banner */}
              <div className="mt-6">
                <div className="flex items-center justify-between text-[11px] mb-3 font-display">
                  <span className="text-gray-400">Selected Treatment:</span>
                  <span className="text-gold-dark font-medium truncate max-w-[150px]">{selectedService.name}</span>
                </div>
                
                <button
                  id="btn-confirm-booking"
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-4 bg-[#1A1A1A] hover:bg-[#B76E79] dark:bg-[#B76E79] dark:hover:bg-[#FAF7F6] dark:hover:text-[#1A1A1A] text-white font-display text-xs font-semibold rounded-xl transition flex justify-center items-center gap-2 tracking-widest uppercase"
                >
                  {isLoading ? "Consulting Slots..." : "Confirm Booking (+150 PTS)"}
                </button>
              </div>

            </form>
          </div>

        </div>
      )}

    </div>
  );
}
