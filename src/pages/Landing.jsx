import { useState } from "react";
import {
  Briefcase,
  Target,
  TrendingUp,
  Chrome,
  CheckCircle,
  ArrowRight,
  Menu,
  X,
  BarChart3,
  Bell,
  Lock,
} from "lucide-react";
import SignUpModal from "../components/SignUpModal";
import LoginModal from "../components/LoginModal";

const features = [
  {
    icon: <Briefcase className="w-10 h-10" />,
    title: "Track Every Application",
    description:
      "Never lose track of where you've applied. Keep all your job applications organized in one place.",
    gradient: "from-emerald-500 to-teal-500",
  },
  {
    icon: <Chrome className="w-10 h-10" />,
    title: "Chrome Extension",
    description:
      "Save jobs directly from LinkedIn with one click. No manual data entry needed.",
    gradient: "from-violet-500 to-purple-500",
  },
  {
    icon: <BarChart3 className="w-10 h-10" />,
    title: "Analytics Dashboard",
    description:
      "Get insights into your job search with beautiful charts and detailed statistics.",
    gradient: "from-amber-500 to-orange-500",
  },
  {
    icon: <Bell className="w-10 h-10" />,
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
      <nav className="fixed w-full bg-white/80 backdrop-blur-md shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-600 to-teal-600 rounded-lg flex items-center justify-center">
                <Briefcase className="w-6 h-6 text-white" />
              </div>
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
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-4 py-4 space-y-3">
              <a
                href="#features"
                className="block text-gray-700 hover:text-emerald-600">
                Features
              </a>
              <a
                href="#how-it-works"
                className="block text-gray-700 hover:text-emerald-600">
                How it Works
              </a>
              <a
                href="#pricing"
                className="block text-gray-700 hover:text-emerald-600">
                Pricing
              </a>
              <button
                onClick={() => {
                  setShowLogin(true);
                  setIsMenuOpen(false);
                }}
                className="block w-full text-left text-gray-700 hover:text-emerald-600">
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
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <div className="inline-flex items-center space-x-2 bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full mb-6">
              <CheckCircle className="w-4 h-4" />
              <span className="text-sm font-medium">
                Now with Chrome Extension Support
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent leading-tight">
              Track Your Job Hunt
              <br />
              Like a Pro
            </h1>

            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Stop losing track of your applications. Organize, monitor, and
              succeed in your job search with our powerful tracking platform.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <button
                onClick={() => setShowSignup(true)}
                className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-2xl transition-all transform hover:scale-105 flex items-center space-x-2">
                <span>Start tracking for free</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="py-10 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Everything You Need to
              <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                {" "}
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
                className="group relative bg-white rounded-3xl p-8 transition-all duration-300 transform hover:-translate-y-2 border-2 border-gray-200 hover:border-gray-300 overflow-hidden">
                {/* Gradient background on hover */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>

                {/* Icon with gradient background */}
                <div className="relative">
                  <div
                    className={`w-16 h-16 bg-gradient-to-br ${feature.gradient} rounded-2xl flex items-center justify-center text-white mb-6 transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                    {feature.icon}
                  </div>

                  <h3 className="text-xl font-bold mb-3 text-gray-900">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>

                  {/* Decorative element */}
                  <div
                    className={`absolute -bottom-2 -right-2 w-24 h-24 bg-gradient-to-br ${feature.gradient} rounded-full opacity-0 group-hover:opacity-10 blur-2xl transition-opacity duration-300`}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Simple, Fast,
              <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                {" "}
                Effective
              </span>
            </h2>
            <p className="text-xl text-gray-600">Get started in 3 easy steps</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Sign Up",
                desc: "Create your free account in seconds",
              },
              {
                step: "02",
                title: "Install Extension",
                desc: "Add our Chrome extension to LinkedIn",
              },
              {
                step: "03",
                title: "Track & Succeed",
                desc: "Save jobs and monitor your progress",
              },
            ].map((item, index) => (
              <div key={index} className="relative">
                <div className="bg-white p-8 rounded-2xl shadow-lg text-center hover:shadow-xl transition-shadow">
                  <div className="text-6xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent mb-4">
                    {item.step}
                  </div>
                  <h3 className="text-2xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.desc}</p>
                </div>
                {index < 2 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <ArrowRight className="w-8 h-8 text-emerald-600" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-emerald-600 to-teal-600">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Take Control of Your Job Search?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of job seekers who are already tracking their way to
            success
          </p>
          <button
            onClick={() => setShowSignup(true)}
            className="bg-white text-emerald-600 px-8 py-4 rounded-full text-lg font-semibold hover:shadow-2xl transition-all transform hover:scale-105">
            Get Started for Free
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-600 to-teal-600 rounded-lg flex items-center justify-center">
              <Briefcase className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-white">AppliedJobs</span>
          </div>
          <p className="text-gray-400 mb-4">
            Track your job applications, land your dream job
          </p>
          <p className="text-sm text-gray-500">
            © 2026 AppliedJobs. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Login Modal */}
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

      {/* Signup Modal */}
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
