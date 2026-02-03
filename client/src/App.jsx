import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Navbar from "./components/Navbar";
import ScrollToTop from "./components/ScrollToTop";
import Home from "./components/Home";
import Search from "./Page/Search";
import BlogPage from "./Page/BlogPage";
import AboutPage from "./Page/AboutPage";
import Profile from "./Page/Profile";
import SignupPage from "./Page/SignupPage";
import LoginPage from "./Page/LoginPage";
import PackagesPage from "./Page/PackagePage";
import VisaApply from "./components/VisaApply";
import VisaPage from "./Page/VisaPage";
import FlightPage from "./Page/FlightPage";
import HolidayPage from "./Page/HolidayPage";
import CarPackagePage from "./Page/CarPackagePage";
import InternationalPack from "./components/InternationalPack";
import PackageDetailPage from "./components/PackageDetailPage";
import CountryPackagesPage from "./Page/CountryPackagesPage";
import NotFound from "./components/NotFound";
import AdminDashboard from "./Page/admin/AdminDashboard";
import RoleSelectionCard from "./components/RoleSelectionCard";
import PrivateRoute from "./Routes/PrivateRoute";
import AdminRoute from "./Routes/AdminRoute";
import UpdatePackage from "./Page/admin/UpdatePackage";
import RatingsPage from "./Page/user/RatingPage";
import Package from "./Page/Package";
import Booking from "./Page/user/Booking";
import Contacts from "./components/Contacts";
import { FaRobot } from "react-icons/fa";
import AskAIModal from "./components/AskAIModal";
import "react-toastify/dist/ReactToastify.css";
import "./App.css";

// ---------------------------------------------
// CHATBOT LOGIC (No API Key Required)
// ---------------------------------------------
const generateResponse = (question) => {
  const q = question.toLowerCase();

  // --------------------
  // GREETINGS
  // --------------------
  if (q.match(/\b(hi|hello|hey|namaste)\b/)) {
    return "👋 Hello! Welcome to Benevolent World Travel. How can I assist you today?";
  }

  // --------------------
  // THANK YOU / BYE
  // --------------------
  if (q.includes("thank")) {
    return "You're most welcome 😊 Let me know if you need anything else!";
  }

  if (q.match(/\b(bye|goodbye|exit)\b/)) {
    return "👋 Safe travels! Hope to see you again soon.";
  }

  // --------------------
  // VISA
  // --------------------
  if (q.includes("visa")) {
    if (q.includes("documents")) {
      return "📄 Visa documents usually include passport, photos, bank statement, itinerary & hotel details. Exact requirements depend on the country.";
    }
    if (q.includes("processing")) {
      return "⏳ Visa processing time depends on the country. On average it takes 7–15 working days.";
    }
    return "🛂 We provide visa assistance for multiple countries. Please visit the Visa section or contact our team for exact requirements.";
  }

  // --------------------
  // PACKAGES / TOURS
  // --------------------
  if (q.includes("package") || q.includes("tour")) {
    if (q.includes("honeymoon")) {
      return "💑 Yes! We offer special honeymoon packages with romantic stays, candlelight dinners & sightseeing.";
    }
    if (q.includes("family")) {
      return "👨‍👩‍👧‍👦 We have family-friendly packages with comfortable hotels and kid-friendly activities.";
    }
    if (q.includes("group")) {
      return "🧳 Group tour packages are available with special discounts. Ideal for friends & corporate trips.";
    }
    return "🌍 We offer domestic & international holiday packages. Explore the Packages page to find the perfect trip.";
  }

  // --------------------
  // COUNTRY SPECIFIC
  // --------------------
  if (q.includes("dubai")) {
    return "🇦🇪 Dubai packages include city tour, desert safari, Burj Khalifa & shopping experiences.";
  }
  if (q.includes("thailand")) {
    return "🇹🇭 Thailand packages include Phuket, Krabi & Bangkok with island tours and nightlife.";
  }
  if (q.includes("georgia")) {
    return "🇬🇪 Georgia tours include Tbilisi, Kazbegi & wine regions with stunning mountain views.";
  }

  // --------------------
  // FLIGHTS
  // --------------------
  if (q.includes("flight") || q.includes("ticket")) {
    if (q.includes("cheap")) {
      return "✈️ We always try to find the best and cheapest flight fares based on your travel dates.";
    }
    return "✈️ Yes, we assist with domestic & international flight bookings. Visit the Flights section.";
  }

  // --------------------
  // PRICE / COST
  // --------------------
  if (q.includes("price") || q.includes("cost") || q.includes("budget")) {
    return "💰 Package prices depend on destination, hotel category & season. Please check package details for exact pricing.";
  }

  // --------------------
  // BEST TIME / DURATION
  // --------------------
  if (q.includes("best time")) {
    return "📅 The best time to travel depends on the destination. Tell me which country you’re planning to visit.";
  }

  if (q.includes("days") || q.includes("duration")) {
    return "⏱️ Most international tours range from 5 to 10 days. Custom durations are also available.";
  }

  // --------------------
  // HOTEL
  // --------------------
  if (q.includes("hotel")) {
    return "🏨 We provide 3★, 4★ & 5★ hotel options depending on your package and budget.";
  }

  // --------------------
  // CAR / CAB
  // --------------------
  if (q.includes("car") || q.includes("cab")) {
    return "🚗 Yes, car rental & sightseeing cabs are available in most destinations.";
  }

  // --------------------
  // BOOKING
  // --------------------
  if (q.includes("book") || q.includes("booking")) {
    return "📝 You can book directly from our website or contact our team for assisted booking.";
  }

  // --------------------
  // PAYMENT
  // --------------------
  if (q.includes("payment") || q.includes("pay")) {
    return "💳 We accept UPI, bank transfer & other secure payment methods.";
  }

  // --------------------
  // CANCELLATION / REFUND
  // --------------------
  if (q.includes("cancel") || q.includes("refund")) {
    return "❗ Cancellation & refund policies vary by package and airline. Please contact support for exact terms.";
  }

  // --------------------
  // OFFERS
  // --------------------
  if (q.includes("offer") || q.includes("discount")) {
    return "🎉 Seasonal offers are available! Check our homepage or contact us for current deals.";
  }

  // --------------------
  // CONTACT
  // --------------------
  if (q.includes("contact") || q.includes("phone") || q.includes("email")) {
    return "📞 Call us at +91 9871047857 or email support@benevolentworld.com for quick assistance.";
  }
   
  if (q.includes("contact") || q.includes("phone") || q.includes("whatsapp")) {
  return {
    type: "contact",
    text: "📞 You can reach us instantly using WhatsApp or call us directly.",
    phone: "9871047857",
    mapLink: "https://maps.google.com/?q=Benevolent+World+Travel+Dwarka+Delhi"
  };
}

  // --------------------
  // FALLBACK
  // --------------------
  return "🤔 I’m not sure about that yet. Please rephrase your question or contact our support team for help.";
};

function App() {
  const [showModal, setShowModal] = useState(false);

  const [messages, setMessages] = useState([]);

  const [loading, setLoading] = useState(false);

  const handleAsk = (question) => {
  setLoading(true);

  setMessages(prev => [...prev, { role: "user", text: question }]);

  setTimeout(() => {
    const response = generateResponse(question);

    if (typeof response === "string") {
      setMessages(prev => [...prev, { role: "bot", text: response }]);
    } else {
      setMessages(prev => [
        ...prev,
        {
          role: "bot",
          text: response.text,
          action: response,
        },
        {
          role: "bot",
          text: "💬 Would you like to chat with us on WhatsApp?",
        }
      ]);
    }

    setLoading(false);
  }, 800);
};


  return (
    <>
      <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Navbar />
        <ScrollToTop />
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/select-role" element={<RoleSelectionCard />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/search" element={<Search />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/package" element={<PackagesPage />} />
          <Route path="/package/:id" element={<Package />} />
          <Route path="/package/ratings/:id" element={<RatingsPage />} />
          <Route path="/visa-package" element={<VisaPage />} />
          <Route path="/air-package" element={<FlightPage />} />
          <Route path="/holiday" element={<HolidayPage />} />
          <Route path="/visa-apply" element={<VisaApply />} />
          <Route path="/contact" element={<Contacts />} />
          <Route path="/car-package" element={<CarPackagePage />} />

          <Route path="/international-pack" element={<InternationalPack />} />
          <Route path="/packages/:country" element={<CountryPackagesPage />} />
          <Route
            path="/packages/detail/:slug"
            element={<PackageDetailPage />}
          />

          {/* User Protected Routes */}
          <Route element={<PrivateRoute />}>
            <Route path="/profile/user" element={<Profile />} />
            <Route path="/booking/:packageId" element={<Booking />} />
          </Route>

          {/* Admin Protected Routes */}
          <Route element={<AdminRoute />}>
            <Route path="/profile/admin" element={<AdminDashboard />} />
            <Route
              path="/profile/admin/update-package/:id"
              element={<UpdatePackage />}
            />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>

      <button
        onClick={() => setShowModal(true)}
        className="fixed bottom-6 right-6 z-50 p-4 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-2xl animate-bounce transition-all hover:scale-110"
      >
        <FaRobot size={28} />
      </button>

      <AskAIModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onAsk={handleAsk}
        messages={messages}
        loading={loading}
      />
    </>
  );
}

export default App;
