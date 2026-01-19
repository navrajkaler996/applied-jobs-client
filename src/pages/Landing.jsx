import { useState } from "react";
import SignUpModal from "../components/SignUpModal";
import LoginModal from "../components/LoginModal";

const features = [
  {
    title: "Track Every Application",
    description:
      "Never lose track of where you've applied. Keep all your job applications organized in one place.",
    gradient: "from-emerald-500 to-teal-500",
  },
  {
    title: "Chrome Extension",
    description:
      "Save jobs directly from LinkedIn with one click. No manual data entry needed.",
    gradient: "from-violet-500 to-purple-500",
  },
  {
    title: "Analytics Dashboard",
    description:
      "Get insights into your job search with beautiful charts and detailed statistics.",
    gradient: "from-amber-500 to-orange-500",
  },
  {
    title: "Smart Reminders",
    description:
      "Never miss a follow-up. Get notified about pending applications and deadlines.",
    gradient: "from-rose-500 to-pink-500",
  },
];

export default function Landing() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
      {/* navbar */}
      <nav className="fixed w-full bg-white/80 backdrop-blur-md shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-600 to-teal-600 rounded-lg" />
              <span className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                AppliedJobs
              </span>
            </div>

            <div className="hidden md:flex items-center space-x-8">
              <a
                href="#features"
                className="text-gray-700 hover:text-emerald-600 transition-colors">
                Features
              </a>
              <a
                href="#how-it-works"
                className="text-gray-700 hover:text-emerald-600 transition-colors">
                How it Works
              </a>

              <button
                onClick={() => setShowLogin(true)}
                className="text-gray-700 hover:text-emerald-600 transition-colors font-medium">
                Login
              </button>
              <button
                onClick={() => setShowSignup(true)}
                className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-6 py-2 rounded-full hover:shadow-lg transition-all transform hover:scale-105">
                Sign Up Free
              </button>
            </div>

            <button
              className="md:hidden text-sm font-medium"
              onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? "Close" : "Menu"}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-4 py-4 space-y-3">
              <a href="#features" className="block text-gray-700">
                Features
              </a>
              <a href="#how-it-works" className="block text-gray-700">
                How it Works
              </a>
              <button
                onClick={() => {
                  setShowLogin(true);
                  setIsMenuOpen(false);
                }}
                className="block w-full text-left text-gray-700">
                Login
              </button>
              <button
                onClick={() => {
                  setShowSignup(true);
                  setIsMenuOpen(false);
                }}
                className="block w-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-6 py-2 rounded-full">
                Sign Up Free
              </button>
            </div>
          </div>
        )}
      </nav>

      <section className="pt-32 pb-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full mb-6">
            <span className="text-sm font-medium">
              Now with Chrome Extension Support
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent">
            Track Your Job Hunt
            <br />
            Like a Pro
          </h1>

          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Stop losing track of your applications. Organize, monitor, and
            succeed in your job search with our powerful tracking platform.
          </p>

          <button
            onClick={() => setShowSignup(true)}
            className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-2xl transition-all transform hover:scale-105">
            Start tracking for free
          </button>
        </div>
      </section>

      <section id="features" className="py-10 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Everything You Need to{" "}
              <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                Succeed
              </span>
            </h2>
            <p className="text-xl text-gray-600">
              Powerful features designed for modern job seekers
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="relative bg-white rounded-3xl p-8 border-2 border-gray-200 hover:border-gray-300 transition-all">
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-5 rounded-3xl`}
                />
                <h3 className="text-xl font-bold mb-3 text-gray-900 relative">
                  {feature.title}
                </h3>
                <p className="text-gray-600 relative">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Simple, Fast{" "}
              <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                Effective
              </span>
            </h2>
            <p className="text-xl text-gray-600">Get started in 3 easy steps</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {["Sign Up", "Install Extension", "Track & Succeed"].map(
              (title, index) => (
                <div
                  key={index}
                  className="bg-white p-8 rounded-2xl shadow-lg text-center">
                  <div className="text-6xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent mb-4">
                    0{index + 1}
                  </div>
                  <h3 className="text-2xl font-semibold mb-2">{title}</h3>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-emerald-600 to-teal-600">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Take Control of Your Job Search?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of job seekers already tracking their success
          </p>
          <button
            onClick={() => setShowSignup(true)}
            className="bg-white text-emerald-600 px-8 py-4 rounded-full text-lg font-semibold hover:shadow-2xl transition-all transform hover:scale-105">
            Get Started for Free
          </button>
        </div>
      </section>

      {/* footer */}
      <footer className="bg-gray-900 text-gray-300 py-12 px-4">
        <div className="text-center">
          <div className="w-10 h-10 mx-auto mb-4 bg-gradient-to-br from-emerald-600 to-teal-600 rounded-lg" />
          <p className="text-gray-400 mb-2">
            Track your job applications, land your dream job
          </p>
          <p className="text-sm text-gray-500">
            © 2026 AppliedJobs. All rights reserved.
          </p>
        </div>
      </footer>

      {showLogin && (
        <LoginModal
          isOpen={showLogin}
          onClose={() => setShowLogin(false)}
          onSwitchToSignup={() => {
            setShowLogin(false);
            setShowSignup(true);
          }}
        />
      )}

      {showSignup && (
        <SignUpModal
          isOpen={showSignup}
          onClose={() => setShowSignup(false)}
          onSwitchToLogin={() => {
            setShowSignup(false);
            setShowLogin(true);
          }}
        />
      )}
    </div>
  );
}
