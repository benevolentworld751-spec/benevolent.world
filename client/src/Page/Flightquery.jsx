import { useState } from "react";
// 1. Import EmailJS
import {
  FaPlane,
  FaPlaneDeparture,
  FaPlaneArrival,
  FaCalendarAlt,
  FaUser,
  FaPhoneAlt,
  FaEnvelope,
  FaSearch,
  FaCheckCircle,
} from "react-icons/fa";
import { MdFlightClass, MdAirlineSeatReclineExtra } from "react-icons/md";
import emailjs from "@emailjs/browser";
// ... (Keep the AIRLINES, CLASSES, MEAL_PREFS, TRIP_TYPES constants as they were)
const AIRLINES = [
    { code: "AI", name: "Air India", country: "India", flag: "🇮🇳" },
    { code: "6E", name: "IndiGo", country: "India", flag: "🇮🇳" },
    { code: "SG", name: "SpiceJet", country: "India", flag: "🇮🇳" },
    { code: "UK", name: "Vistara", country: "India", flag: "🇮🇳" },
    { code: "G8", name: "Go First", country: "India", flag: "🇮🇳" },
    { code: "IX", name: "Air Asia India", country: "India", flag: "🇮🇳" },
    { code: "EK", name: "Emirates", country: "UAE", flag: "🇦🇪" },
    { code: "EY", name: "Etihad Airways", country: "UAE", flag: "🇦🇪" },
    { code: "QR", name: "Qatar Airways", country: "Qatar", flag: "🇶🇦" },
    { code: "SQ", name: "Singapore Airlines", country: "Singapore", flag: "🇸🇬" },
    { code: "TG", name: "Thai Airways", country: "Thailand", flag: "🇹🇭" },
    { code: "MH", name: "Malaysia Airlines", country: "Malaysia", flag: "🇲🇾" },
    { code: "CX", name: "Cathay Pacific", country: "Hong Kong", flag: "🇭🇰" },
    { code: "BA", name: "British Airways", country: "UK", flag: "🇬🇧" },
    { code: "LH", name: "Lufthansa", country: "Germany", flag: "🇩🇪" },
    { code: "AF", name: "Air France", country: "France", flag: "🇫🇷" },
    { code: "KL", name: "KLM Royal Dutch", country: "Netherlands", flag: "🇳🇱" },
    { code: "UA", name: "United Airlines", country: "USA", flag: "🇺🇸" },
    { code: "AA", name: "American Airlines", country: "USA", flag: "🇺🇸" },
    { code: "DL", name: "Delta Air Lines", country: "USA", flag: "🇺🇸" },
    { code: "TK", name: "Turkish Airlines", country: "Turkey", flag: "🇹🇷" },
    { code: "MS", name: "EgyptAir", country: "Egypt", flag: "🇪🇬" },
    { code: "ET", name: "Ethiopian Airlines", country: "Ethiopia", flag: "🇪🇹" },
    { code: "QF", name: "Qantas", country: "Australia", flag: "🇦🇺" },
    { code: "JL", name: "Japan Airlines", country: "Japan", flag: "🇯🇵" },
    { code: "NH", name: "All Nippon Airways", country: "Japan", flag: "🇯🇵" },
    { code: "OZ", name: "Asiana Airlines", country: "South Korea", flag: "🇰🇷" },
    { code: "KE", name: "Korean Air", country: "South Korea", flag: "🇰🇷" },
    { code: "SV", name: "Saudia", country: "Saudi Arabia", flag: "🇸🇦" },
    { code: "GF", name: "Gulf Air", country: "Bahrain", flag: "🇧🇭" },
    { code: "WY", name: "Oman Air", country: "Oman", flag: "🇴🇲" },
    { code: "FZ", name: "flydubai", country: "UAE", flag: "🇦🇪" },
    { code: "AK", name: "AirAsia", country: "Malaysia", flag: "🇲🇾" },
    { code: "FR", name: "Ryanair", country: "Ireland", flag: "🇮🇪" },
    { code: "U2", name: "easyJet", country: "UK", flag: "🇬🇧" },
  ];
  
  const CLASSES = ["Economy", "Premium Economy", "Business", "First Class"];
  const MEAL_PREFS = [
    "No Preference","Vegetarian","Vegan","Halal","Kosher",
    "Diabetic","Low Calorie","Gluten Free","Asian Vegetarian",
  ];
  const TRIP_TYPES = ["One Way", "Round Trip", "Multi City"];

const initialForm = {
  tripType: "Round Trip", from: "", to: "",
  departDate: "", returnDate: "",
  adults: 1, children: 0, infants: 0,
  cabinClass: "Economy", airlines: [],
  flexibleDates: false, directOnly: false,
  firstName: "", lastName: "", email: "", phone: "", nationality: "",
  mealPreference: "No Preference", seatPreference: "No Preference",
  specialRequests: "", baggageExtra: false, travelInsurance: false,
  multiCityLegs: [{ from: "", to: "", date: "" }],
};

// ... (Keep InputField, SelectField, StepBadge components as they were)
const InputField = ({ label, icon: Icon, error, ...props }) => (
    <div className="flex flex-col gap-1">
      <label className="text-xs font-semibold text-slate-500 uppercase tracking-widest">{label}</label>
      <div className={`flex items-center gap-3 bg-white border-2 rounded-xl px-4 py-3 transition-all duration-200 focus-within:border-blue-500 focus-within:shadow-md ${error ? "border-red-400" : "border-slate-200"}`}>
        {Icon && <Icon className="text-slate-400 shrink-0" size={16} />}
        <input {...props} className="flex-1 text-sm text-slate-700 bg-transparent outline-none placeholder:text-slate-300" />
      </div>
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
  
  const SelectField = ({ label, icon: Icon, children, ...props }) => (
    <div className="flex flex-col gap-1">
      <label className="text-xs font-semibold text-slate-500 uppercase tracking-widest">{label}</label>
      <div className="flex items-center gap-3 bg-white border-2 border-slate-200 rounded-xl px-4 py-3 transition-all duration-200 focus-within:border-blue-500 focus-within:shadow-md">
        {Icon && <Icon className="text-slate-400 shrink-0" size={16} />}
        <select {...props} className="flex-1 text-sm text-slate-700 bg-transparent outline-none appearance-none">{children}</select>
      </div>
    </div>
  );
  
  const StepBadge = ({ step, active, done }) => (
    <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-all duration-300 ${done ? "bg-blue-600 border-blue-600 text-white" : active ? "bg-white border-blue-600 text-blue-600 shadow-lg" : "bg-white border-slate-300 text-slate-400"}`}>
      {done ? <FaCheckCircle size={16} /> : step}
    </div>
  );
emailjs.init("jtoDk1LJLnyDcepP1"); 
const FlightQuery = () => {
  const [form, setForm] = useState(initialForm);
  const [currentStep, setCurrentStep] = useState(1);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false); // New state
  const [airlineSearch, setAirlineSearch] = useState("");

  const set = (key, val) => setForm((f) => ({ ...f, [key]: val }));

  // --- EMAIL SENDING LOGIC ---
const handleSubmit = async () => {
    if (!validateStep(3)) return;

    setIsSending(true);
    const multiCityText = form.multiCityLegs
  .map((leg, i) => `Leg ${i+2}: ${leg.from} to ${leg.to} on ${leg.date}`)
  .join("\n");
    // 1. Prepare the data (Ensure these match your EmailJS Template {{variables}})
    const templateParams = {
      title: "New Flight Query", // Matches {{title}} in your subject line
      name: `${form.firstName}`,  // Matches {{name}} in your template
      from_name: `${form.firstName} ${form.lastName}`,
      user_email: form.email,
      user_phone: form.phone,
      nationality: form.nationality,
      route: `${form.from} to ${form.to}`,
      trip_type: form.tripType,
      dates: `Depart: ${form.departDate} ${form.returnDate ? "| Return: " + form.returnDate : ""}`,
      passengers: `Adults: ${form.adults}, Children: ${form.children}, Infants: ${form.infants}`,
      cabin_class: form.cabinClass,
      preferred_airlines: form.airlines.join(", ") || "Any",
      meal_preference: form.mealPreference,
      seat_preference: form.seatPreference,
      add_ons: `${form.baggageExtra ? "Extra Baggage " : ""}${form.travelInsurance ? "Insurance" : ""}`,
      special_requests: form.specialRequests,
      direct_only: form.directOnly ? "Yes" : "No",
      flexible_dates: form.flexibleDates ? "Yes" : "No",
      multi_city_details: multiCityText,
      time: new Date().toLocaleString(), // Matches {{time}} in your template
    };
//  templateParams.multi_city_details = multiCityText;
    try {
      // 2. Correct syntax for sending (Strings only, no labels)
      await emailjs.send(
        "service_vraqqnw",    // Service ID
        "template_dmuc1nw",   // Template ID
        templateParams,       // Your data
        "jtoDk1LJLnyDcepP1"   // Public Key
      );
      
      setSubmitted(true);
    } catch (error) {
      console.error("EmailJS Error:", error);
      alert("Something went wrong. Please check your browser console (F12) for the specific error.");
    } finally {
      setIsSending(false);
    }
  };
  // ---------------------------

  const toggleAirline = (code) => {
    set("airlines", form.airlines.includes(code)
      ? form.airlines.filter((c) => c !== code)
      : [...form.airlines, code]);
  };

  const filteredAirlines = AIRLINES.filter((a) =>
    a.name.toLowerCase().includes(airlineSearch.toLowerCase()) ||
    a.code.toLowerCase().includes(airlineSearch.toLowerCase()) ||
    a.country.toLowerCase().includes(airlineSearch.toLowerCase())
  );

  const validateStep = (step) => {
    const e = {};
    if (step === 1) {
      if (!form.from) e.from = "Departure city required";
      if (!form.to) e.to = "Arrival city required";
      if (!form.departDate) e.departDate = "Departure date required";
      if (form.tripType === "Round Trip" && !form.returnDate) e.returnDate = "Return date required";
    }
    if (step === 2) {
      // if (!form.airlines.length) e.airlines = "Select at least one airline";
    }
    if (step === 3) {
      if (!form.firstName) e.firstName = "First name required";
      if (!form.lastName) e.lastName = "Last name required";
      if (!form.email || !/\S+@\S+\.\S+/.test(form.email)) e.email = "Valid email required";
      if (!form.phone) e.phone = "Phone number required";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleNext = () => { if (validateStep(currentStep)) setCurrentStep((s) => s + 1); };
  const handleBack = () => setCurrentStep((s) => s - 1);

  const totalPassengers = form.adults + form.children + form.infants;
  const today = new Date().toISOString().split("T")[0];

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center p-6">
        <div className="bg-white rounded-3xl shadow-2xl p-12 max-w-lg w-full text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <FaCheckCircle className="text-green-600 text-4xl" />
          </div>
          <h2 className="text-3xl font-black text-slate-800 mb-3">Query Sent!</h2>
          <p className="text-slate-500 mb-2">
            Thank you, <strong>{form.firstName}</strong>! Your request has been sent to <strong>ops@benevolent.world</strong>.
          </p>
          <p className="text-sm text-slate-400 mb-8">Our team will respond within 2 hours.</p>
          <button
            onClick={() => { setSubmitted(false); setForm(initialForm); setCurrentStep(1); }}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl transition-all duration-300"
          >
            Submit Another Query
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
       {/* ... (Keep Hero and Steps UI as they were) */}
       <div className="relative bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none select-none">
          <div className="absolute top-6 left-10 text-8xl">✈</div>
          <div className="absolute top-4 right-20 text-6xl rotate-12">✈</div>
          <div className="absolute bottom-2 left-1/3 text-5xl -rotate-12">✈</div>
        </div>
        <div className="relative container mx-auto px-6 py-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
              <FaPlane size={18} />
            </div>
            <span className="text-blue-200 font-semibold text-sm uppercase tracking-widest">Benevolent World Travel</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black mb-2">Flight Query</h1>
          <p className="text-blue-200 text-lg max-w-lg">Tell us your requirements — our experts will find the perfect flight options for you.</p>
        </div>
      </div>

      {/* Step Indicator */}
      <div className="bg-white shadow-sm border-b border-slate-100">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-center gap-0 max-w-md mx-auto">
            {["Flight Info", "Airlines", "Passenger"].map((label, i) => (
              <div key={i} className="flex items-center flex-1">
                <div className="flex flex-col items-center flex-1">
                  <StepBadge step={i + 1} active={currentStep === i + 1} done={currentStep > i + 1} />
                  <span className={`text-xs mt-1 font-semibold ${currentStep === i + 1 ? "text-blue-600" : currentStep > i + 1 ? "text-blue-400" : "text-slate-400"}`}>{label}</span>
                </div>
                {i < 2 && <div className={`h-0.5 flex-1 mx-1 rounded transition-all duration-500 ${currentStep > i + 1 ? "bg-blue-500" : "bg-slate-200"}`} />}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-10 max-w-4xl">
        <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">

          {/* STEP 1 */}
          {currentStep === 1 && (
            <div className="p-8 space-y-6">
              <h2 className="text-2xl font-black text-slate-800 flex items-center gap-2">
                <FaPlaneDeparture className="text-blue-600" /> Flight Details
              </h2>

              {/* Trip Type */}
              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-widest">Trip Type</label>
                <div className="flex gap-3 flex-wrap">
                  {TRIP_TYPES.map((t) => (
                    <button key={t} onClick={() => set("tripType", t)}
                      className={`px-5 py-2.5 rounded-xl text-sm font-semibold border-2 transition-all duration-200 ${form.tripType === t ? "bg-blue-600 border-blue-600 text-white shadow-md" : "bg-white border-slate-200 text-slate-600 hover:border-blue-400"}`}>
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <InputField label="From (City or Airport)" icon={FaPlaneDeparture} placeholder="e.g. New Delhi (DEL)" value={form.from} onChange={(e) => set("from", e.target.value)} error={errors.from} />
                <InputField label="To (City or Airport)" icon={FaPlaneArrival} placeholder="e.g. Dubai (DXB)" value={form.to} onChange={(e) => set("to", e.target.value)} error={errors.to} />
              </div>

              {form.tripType === "Multi City" && (
                <div className="space-y-3">
                  <label className="text-xs font-semibold text-slate-500 uppercase tracking-widest block">Additional Legs</label>
                  {form.multiCityLegs.map((leg, idx) => (
                    <div key={idx} className="grid grid-cols-1 md:grid-cols-3 gap-3 p-4 bg-slate-50 rounded-2xl">
                      <InputField label={`Leg ${idx + 2} From`} placeholder="City" value={leg.from} onChange={(e) => { const legs = [...form.multiCityLegs]; legs[idx].from = e.target.value; set("multiCityLegs", legs); }} />
                      <InputField label={`Leg ${idx + 2} To`} placeholder="City" value={leg.to} onChange={(e) => { const legs = [...form.multiCityLegs]; legs[idx].to = e.target.value; set("multiCityLegs", legs); }} />
                      <InputField label="Date" type="date" min={today} value={leg.date} onChange={(e) => { const legs = [...form.multiCityLegs]; legs[idx].date = e.target.value; set("multiCityLegs", legs); }} />
                    </div>
                  ))}
                  <button onClick={() => set("multiCityLegs", [...form.multiCityLegs, { from: "", to: "", date: "" }])} className="text-blue-600 text-sm font-semibold hover:underline">+ Add another leg</button>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <InputField label="Departure Date" icon={FaCalendarAlt} type="date" min={today} value={form.departDate} onChange={(e) => set("departDate", e.target.value)} error={errors.departDate} />
                {form.tripType === "Round Trip" && (
                  <InputField label="Return Date" icon={FaCalendarAlt} type="date" min={form.departDate || today} value={form.returnDate} onChange={(e) => set("returnDate", e.target.value)} error={errors.returnDate} />
                )}
              </div>

              {/* Passengers */}
              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-widest">Passengers</label>
                <div className="grid grid-cols-3 gap-4">
                  {[{ label: "Adults (12+)", key: "adults", min: 1 }, { label: "Children (2–11)", key: "children", min: 0 }, { label: "Infants (<2)", key: "infants", min: 0 }].map(({ label, key, min }) => (
                    <div key={key} className="bg-slate-50 rounded-2xl p-4 flex flex-col items-center gap-2 border border-slate-200">
                      <span className="text-xs font-semibold text-slate-500 text-center">{label}</span>
                      <div className="flex items-center gap-3">
                        <button onClick={() => set(key, Math.max(min, form[key] - 1))} className="w-8 h-8 rounded-full bg-white border-2 border-slate-200 text-slate-600 font-bold hover:border-blue-400 hover:text-blue-600 transition-all">−</button>
                        <span className="text-lg font-black text-slate-800 w-6 text-center">{form[key]}</span>
                        <button onClick={() => set(key, form[key] + 1)} className="w-8 h-8 rounded-full bg-white border-2 border-slate-200 text-slate-600 font-bold hover:border-blue-400 hover:text-blue-600 transition-all">+</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Cabin Class */}
              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-widest">Cabin Class</label>
                <div className="flex gap-3 flex-wrap">
                  {CLASSES.map((c) => (
                    <button key={c} onClick={() => set("cabinClass", c)}
                      className={`px-4 py-2 rounded-xl text-sm font-semibold border-2 transition-all duration-200 ${form.cabinClass === c ? "bg-blue-600 border-blue-600 text-white shadow-md" : "bg-white border-slate-200 text-slate-600 hover:border-blue-400"}`}>
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-6 flex-wrap">
                {[{ key: "directOnly", label: "Direct Flights Only" }, { key: "flexibleDates", label: "Flexible Dates (±3 days)" }].map(({ key, label }) => (
                  <label key={key} className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" checked={form[key]} onChange={(e) => set(key, e.target.checked)} className="w-4 h-4 accent-blue-600" />
                    <span className="text-sm text-slate-600 font-medium">{label}</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* STEP 2 */}
          {currentStep === 2 && (
            <div className="p-8 space-y-5">
              <h2 className="text-2xl font-black text-slate-800 flex items-center gap-2">
                <FaPlane className="text-blue-600" /> Select Airlines
              </h2>
              <p className="text-slate-500 text-sm">Choose one or more preferred airlines. Our team will source the best fares on your selections.</p>

              {errors.airlines && <p className="text-sm text-red-500 bg-red-50 border border-red-200 rounded-xl px-4 py-2">⚠ {errors.airlines}</p>}

              <div className="flex items-center gap-3 bg-slate-50 border-2 border-slate-200 rounded-xl px-4 py-3 focus-within:border-blue-500 transition-all">
                <FaSearch className="text-slate-400" size={14} />
                <input placeholder="Search airline by name, code or country…" value={airlineSearch} onChange={(e) => setAirlineSearch(e.target.value)} className="flex-1 text-sm bg-transparent outline-none text-slate-700 placeholder:text-slate-400" />
              </div>

              {form.airlines.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {form.airlines.map((code) => {
                    const al = AIRLINES.find((a) => a.code === code);
                    return (
                      <span key={code} className="flex items-center gap-1.5 bg-blue-100 text-blue-700 text-xs font-bold px-3 py-1.5 rounded-full">
                        {al?.flag} {al?.name}
                        <button onClick={() => toggleAirline(code)} className="ml-1 hover:text-red-500">×</button>
                      </span>
                    );
                  })}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 max-h-96 overflow-y-auto pr-1">
                {filteredAirlines.map((airline) => {
                  const selected = form.airlines.includes(airline.code);
                  return (
                    <button key={airline.code} onClick={() => toggleAirline(airline.code)}
                      className={`flex items-center gap-3 p-3 rounded-2xl border-2 text-left transition-all duration-200 ${selected ? "bg-blue-50 border-blue-500 shadow-md" : "bg-white border-slate-200 hover:border-blue-300 hover:shadow-sm"}`}>
                      <span className="text-2xl">{airline.flag}</span>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold text-slate-800 truncate">{airline.name}</p>
                        <p className="text-xs text-slate-500">{airline.code} · {airline.country}</p>
                      </div>
                      {selected && <FaCheckCircle className="text-blue-600 shrink-0" size={16} />}
                    </button>
                  );
                })}
              </div>
              <p className="text-xs text-slate-400 text-center">{form.airlines.length} airline{form.airlines.length !== 1 ? "s" : ""} selected</p>
            </div>
          )}

          {/* STEP 3 */}
          {currentStep === 3 && (
            <div className="p-8 space-y-6">
              <h2 className="text-2xl font-black text-slate-800 flex items-center gap-2">
                <FaUser className="text-blue-600" /> Passenger Details
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <InputField label="First Name" icon={FaUser} placeholder="John" value={form.firstName} onChange={(e) => set("firstName", e.target.value)} error={errors.firstName} />
                <InputField label="Last Name" placeholder="Doe" value={form.lastName} onChange={(e) => set("lastName", e.target.value)} error={errors.lastName} />
                <InputField label="Email Address" icon={FaEnvelope} type="email" placeholder="john@example.com" value={form.email} onChange={(e) => set("email", e.target.value)} error={errors.email} />
                <InputField label="Phone Number" icon={FaPhoneAlt} type="tel" placeholder="+91 98765 43210" value={form.phone} onChange={(e) => set("phone", e.target.value)} error={errors.phone} />
                <InputField label="Nationality" placeholder="Indian" value={form.nationality} onChange={(e) => set("nationality", e.target.value)} />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <SelectField label="Meal Preference" icon={MdAirlineSeatReclineExtra} value={form.mealPreference} onChange={(e) => set("mealPreference", e.target.value)}>
                  {MEAL_PREFS.map((m) => <option key={m}>{m}</option>)}
                </SelectField>
                <SelectField label="Seat Preference" icon={MdFlightClass} value={form.seatPreference} onChange={(e) => set("seatPreference", e.target.value)}>
                  {["No Preference", "Window", "Aisle", "Middle"].map((s) => <option key={s}>{s}</option>)}
                </SelectField>
              </div>

              <div className="flex flex-col gap-3">
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-widest">Add-ons</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    { key: "baggageExtra", label: "Extra Baggage", desc: "Add checked baggage allowance", icon: "🧳" },
                    { key: "travelInsurance", label: "Travel Insurance", desc: "Coverage for delays and cancellations", icon: "🛡️" },
                  ].map(({ key, label, desc, icon }) => (
                    <label key={key} onClick={() => set(key, !form[key])}
                      className={`flex items-center gap-4 p-4 rounded-2xl border-2 cursor-pointer transition-all duration-200 ${form[key] ? "border-blue-500 bg-blue-50" : "border-slate-200 bg-white hover:border-blue-300"}`}>
                      <span className="text-2xl">{icon}</span>
                      <div>
                        <p className="font-bold text-slate-700 text-sm">{label}</p>
                        <p className="text-xs text-slate-500">{desc}</p>
                      </div>
                      {form[key] && <FaCheckCircle className="text-blue-600 ml-auto" size={18} />}
                    </label>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-widest">Special Requests</label>
                <textarea rows={4} placeholder="Wheelchair assistance, travelling with pets, anniversary trip, visa help, etc." value={form.specialRequests} onChange={(e) => set("specialRequests", e.target.value)}
                  className="w-full bg-white border-2 border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-700 outline-none resize-none focus:border-blue-500 focus:shadow-md transition-all placeholder:text-slate-300" />
              </div>

              {/* Summary */}
              <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-2xl p-5">
                <p className="text-xs font-bold uppercase tracking-widest text-blue-200 mb-3">Trip Summary</p>
                <div className="grid grid-cols-2 gap-y-2 text-sm">
                  {[
                    ["Route", `${form.from || "—"} → ${form.to || "—"}`],
                    ["Date", form.departDate || "—"],
                    ["Passengers", `${totalPassengers} pax`],
                    ["Class", form.cabinClass],
                    ["Airlines", form.airlines.length ? form.airlines.join(", ") : "Any"],
                  ].map(([k, v]) => (
                    <><span key={k + "k"} className="text-blue-200">{k}</span><span key={k + "v"} className="font-bold">{v}</span></>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Footer Nav */}
          <div className="px-8 pb-8 flex justify-between items-center">
            {currentStep > 1 ? (
              <button onClick={handleBack} className="px-6 py-3 rounded-xl border-2 border-slate-200 text-slate-600 font-semibold hover:border-slate-400 transition-all">← Back</button>
            ) : <div />}

            {currentStep < 3 ? (
              <button onClick={handleNext} className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">Continue →</button>
            ) : (
              <button 
                onClick={handleSubmit} 
                disabled={isSending}
                className={`px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold rounded-xl shadow-lg transition-all duration-300 flex items-center gap-2 ${isSending ? 'opacity-70 cursor-not-allowed' : 'hover:from-blue-700 hover:to-indigo-700 hover:shadow-xl'}`}
              >
                {isSending ? "Sending..." : <><FaPlane /> Submit Query</>}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FlightQuery;