
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-purple-50 to-white py-24">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

        <div>
          <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm mb-6">
            <Sparkles size={16} />
            Your intelligent productivity companion
          </div>

          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
            Take Control of Your
            <span className="text-purple-600"> Day.</span>
          </h1>

          <p className="text-gray-600 text-lg mt-6 leading-relaxed">
            Plan smarter, manage your time, and achieve your goals
            with personalized AI-powered productivity suggestions.
          </p>

          <Link
            to="/dashboard"
            className="inline-flex items-center gap-2 mt-8 bg-purple-600 text-white px-7 py-3 rounded-xl hover:bg-purple-700"
          >
            Get Started <ArrowRight size={18} />
          </Link>
        </div>

        <div className="bg-white rounded-3xl shadow-xl border border-purple-100 p-8 min-h-72 flex items-center justify-center">
          <div className="text-center">
            <Sparkles size={55} className="mx-auto text-purple-500" />
            <h2 className="text-2xl font-bold mt-5">Your Day, Optimized.</h2>
            <p className="text-gray-500 mt-2">
              Plan. Focus. Achieve.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
