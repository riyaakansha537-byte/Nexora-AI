
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between gap-6">

        <div>
          <h2 className="text-2xl font-bold text-purple-400">
            Nexora AI
          </h2>
          <p className="text-gray-400 mt-2 text-sm">
            Plan your day. Optimize your time. Make meaningful progress.
          </p>
        </div>

        <div className="flex gap-6 text-sm text-gray-300">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/login">Login</Link>
        </div>

      </div>

      <p className="text-center text-gray-500 text-sm mt-8">
        © 2026 Nexora AI. All rights reserved.
      </p>
    </footer>
  );
}
