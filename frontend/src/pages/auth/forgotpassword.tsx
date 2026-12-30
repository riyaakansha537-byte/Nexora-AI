
import { Link } from "react-router-dom";
import { Mail, ArrowLeft } from "lucide-react";

export default function ForgotPassword() {
  return (
    <main className="min-h-[85vh] bg-slate-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-white border border-gray-200 rounded-2xl shadow-sm p-8">

        <div className="w-12 h-12 mx-auto rounded-xl bg-purple-100 flex items-center justify-center">
          <Mail className="text-purple-600" size={24} />
        </div>

        <h1 className="text-3xl font-bold text-center mt-5">
          Forgot password?
        </h1>

        <p className="text-gray-500 text-center mt-3 leading-relaxed">
          Enter your registered email address. We'll help you
          reset your password once recovery is connected.
        </p>

        <form
          className="mt-8 space-y-5"
          onSubmit={(e) => {
            e.preventDefault();
            alert("Password recovery UI is ready. Email functionality will be added with the backend.");
          }}
        >
          <div>
            <label className="block text-sm font-medium mb-2">
              Email address
            </label>
            <input
              type="email"
              required
              placeholder="you@example.com"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700 transition"
          >
            Send Reset Instructions
          </button>
        </form>

        <Link
          to="/login"
          className="flex items-center justify-center gap-2 mt-7 text-sm text-purple-600 font-semibold hover:underline"
        >
          <ArrowLeft size={16} />
          Back to Login
        </Link>
      </div>
    </main>
  );
}
