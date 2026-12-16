import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function PrivacyPolicy() {
  const [activeTab, setActiveTab] = useState("rider");
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 font-sans flex flex-col justify-between select-none">
      
      {/* Top Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-neutral-200/80 px-5 py-4 sm:px-12 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="p-2 rounded-full hover:bg-neutral-100 transition-colors text-neutral-600 hover:text-black cursor-pointer"
            aria-label="Go back"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <img
            className="h-6 w-auto object-contain"
            src="https://upload.wikimedia.org/wikipedia/commons/c/cc/Uber_logo_2018.png"
            alt="Uber logo"
          />
        </div>
        <Link
          to="/"
          className="text-xs font-semibold uppercase tracking-wider text-neutral-500 hover:text-black transition-colors"
        >
          Home
        </Link>
      </header>

      {/* Main Content Area */}
      <main className="max-w-4xl mx-auto px-5 py-8 sm:px-8 sm:py-12 flex-1 w-full">
        
        {/* Title & Description */}
        <div className="mb-8 text-center sm:text-left">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900">
            Privacy Notice
          </h1>
          <p className="text-neutral-500 text-sm sm:text-base mt-2">
            Learn how Uber collects, uses, and protects data for both Riders and Captains.
          </p>
        </div>

        {/* Audience Toggle Tabs */}
        <div className="flex border-b border-neutral-200 mb-8 space-x-8">
          <button
            onClick={() => setActiveTab("rider")}
            className={`pb-3 text-sm font-semibold transition-all cursor-pointer relative ${
              activeTab === "rider"
                ? "text-black border-b-2 border-black"
                : "text-neutral-400 hover:text-neutral-700"
            }`}
          >
            Rider (User) Privacy
          </button>
          <button
            onClick={() => setActiveTab("captain")}
            className={`pb-3 text-sm font-semibold transition-all cursor-pointer relative ${
              activeTab === "captain"
                ? "text-black border-b-2 border-black"
                : "text-neutral-400 hover:text-neutral-700"
            }`}
          >
            Captain (Driver) Privacy
          </button>
        </div>

        {/* Tab Content: Rider */}
        {activeTab === "rider" && (
          <div className="space-y-6 text-neutral-700 text-sm sm:text-base leading-relaxed">
            <section className="bg-white p-6 rounded-2xl border border-neutral-200/70 shadow-sm space-y-3">
              <h2 className="text-lg font-semibold text-neutral-900">1. Data We Collect from Riders</h2>
              <p>
                When you create a rider account or request a trip, we collect personal information including your full name, email address, phone number, payment details, and real-time pickup/drop-off location data.
              </p>
            </section>

            <section className="bg-white p-6 rounded-2xl border border-neutral-200/70 shadow-sm space-y-3">
              <h2 className="text-lg font-semibold text-neutral-900">2. How We Use Rider Information</h2>
              <ul className="list-disc pl-5 space-y-2 text-neutral-600">
                <li>To connect you with nearby Captains for transportation services.</li>
                <li>To process electronic payments and generate trip receipts.</li>
                <li>To calculate dynamic fares based on route distance and demand.</li>
                <li>To enhance user safety, emergency contacts, and ride-tracking features.</li>
              </ul>
            </section>

            <section className="bg-white p-6 rounded-2xl border border-neutral-200/70 shadow-sm space-y-3">
              <h2 className="text-lg font-semibold text-neutral-900">3. Information Sharing</h2>
              <p>
                During an active trip, your first name, pickup location, and rating are shared with your assigned Captain so they can complete your ride safely and efficiently.
              </p>
            </section>
          </div>
        )}

        {/* Tab Content: Captain */}
        {activeTab === "captain" && (
          <div className="space-y-6 text-neutral-700 text-sm sm:text-base leading-relaxed">
            <section className="bg-white p-6 rounded-2xl border border-neutral-200/70 shadow-sm space-y-3">
              <h2 className="text-lg font-semibold text-neutral-900">1. Data We Collect from Captains</h2>
              <p>
                To onboard and verify Captains, we collect identity verification details, license information, vehicle attributes (color, plate, capacity, vehicle type), background check details, and continuous background location during active shifts.
              </p>
            </section>

            <section className="bg-white p-6 rounded-2xl border border-neutral-200/70 shadow-sm space-y-3">
              <h2 className="text-lg font-semibold text-neutral-900">2. Location & Vehicle Tracking</h2>
              <p>
                We collect location coordinates whenever the Captain app is set to active/online status to match ride requests nearby and calculate accurate fare payouts and ETA metrics.
              </p>
            </section>

            <section className="bg-white p-6 rounded-2xl border border-neutral-200/70 shadow-sm space-y-3">
              <h2 className="text-lg font-semibold text-neutral-900">3. Captain Earnings & Security</h2>
              <ul className="list-disc pl-5 space-y-2 text-neutral-600">
                <li>Bank account information for weekly payout processing.</li>
                <li>Safety monitoring including trip recording options and rider feedback ratings.</li>
                <li>Compliance verification for vehicle registration and insurance validity.</li>
              </ul>
            </section>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-neutral-200 bg-white py-6 px-5 text-center text-xs text-neutral-500">
        <p>© {new Date().getFullYear()} Uber Technologies Inc. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default PrivacyPolicy;
