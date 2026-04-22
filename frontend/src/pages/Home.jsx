import React from "react";
import { Link } from "react-router-dom";
import {
  FileText,
  Zap,
  Shield,
  BarChart3,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

const Home = () => {
  const { user } = useAuth();
  const isLoggedIn = !!user;

  return (
    <div className="relative overflow-hidden font-['Outfit']">
      {/* Hero Section */}
      <section className="relative pt-24 pb-24 sm:pt-40 sm:pb-40">
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -top-[20%] -left-[10%] w-[60%] h-[60%] bg-primary-200/20 rounded-full blur-[120px] animate-pulse"></div>
          <div className="absolute -bottom-[20%] -right-[10%] w-[60%] h-[60%] bg-indigo-200/20 rounded-full blur-[120px]"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-6xl sm:text-8xl font-black tracking-tight text-slate-900 mb-10 leading-[1.1]">
            Turn Dense Text Into <br />
            <span className="bg-gradient-to-r from-primary-600 via-indigo-600 to-blue-600 bg-clip-text text-transparent">
              Actionable Insight
            </span>
          </h1>
          <p className="text-xl sm:text-2xl text-slate-500 max-w-3xl mx-auto mb-14 leading-relaxed font-medium">
            SummarizeAI uses world-class models to boil down documents into
            concise, meaningful summaries in seconds. Stop reading, start
            understanding.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
            <Link
              to={isLoggedIn ? "/summarize" : "/register"}
              className="w-full sm:w-auto bg-gradient-to-r from-primary-600 to-indigo-600 text-white text-xl font-bold px-12 py-5 rounded-2xl flex items-center justify-center gap-3 shadow-[0_20px_50px_rgba(2,132,199,0.3)] hover:shadow-[0_20px_50px_rgba(2,132,199,0.5)] transform hover:-translate-y-1 transition-all group"
            >
              {isLoggedIn ? "Go to Summarizer" : "Get Started for Free"}
              <ArrowRight
                className="group-hover:translate-x-2 transition-transform"
                size={24}
              />
            </Link>
            {!isLoggedIn && (
              <Link
                to="/login"
                className="w-full sm:w-auto px-12 py-5 text-slate-700 text-xl font-bold border-2 border-slate-200 rounded-2xl hover:bg-slate-50 hover:border-slate-300 transition-all text-center"
              >
                Sign In
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
              Features that empower you
            </h2>
            <p className="mt-4 text-slate-600 max-w-2xl mx-auto">
              Everything you need to digest complex information quickly and
              efficiently.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl border border-slate-100 bg-slate-50/50 hover:shadow-xl transition-all duration-300">
              <div className="w-12 h-12 bg-primary-100 text-primary-600 rounded-xl flex items-center justify-center mb-6">
                <FileText size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-900">
                Multi-Format Support
              </h3>
              <p className="text-slate-600">
                Upload PDF, DOCX, TXT files or simply paste text and URLs for
                instant analysis.
              </p>
            </div>

            <div className="p-8 rounded-2xl border border-slate-100 bg-slate-50/50 hover:shadow-xl transition-all duration-300">
              <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center mb-6">
                <Zap size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-900">
                3 Length Presets
              </h3>
              <p className="text-slate-600">
                Choose between Short, Medium, or Detailed summaries to match
                your specific needs.
              </p>
            </div>

            <div className="p-8 rounded-2xl border border-slate-100 bg-slate-50/50 hover:shadow-xl transition-all duration-300">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-6">
                <Shield size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-900">
                Secure Storage
              </h3>
              <p className="text-slate-600">
                Your summaries and history are saved securely, accessible
                anytime from your dashboard.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-50 border-t border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
          <p className="text-slate-500 text-sm">
            © 2026 SummarizeAI. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
