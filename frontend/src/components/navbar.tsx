
import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import {
  Menu,
  X,
  LayoutDashboard,
  CheckSquare,
  CalendarDays,
  Sparkles,
  Timer,
  MoreHorizontal,
  UserCircle,
} from "lucide-react";

const navigation = [
  { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { name: "My Tasks", path: "/tasks", icon: CheckSquare },
  { name: "Planner", path: "/planner", icon: CalendarDays },
  { name: "AI Optimizer", path: "/optimizer", icon: Sparkles },
  { name: "Focus", path: "/focus", icon: Timer },
];

const moreLinks = [
  { name: "Habits & Routines", path: "/habits" },
  { name: "Analytics", path: "/analytics" },
  { name: "About", path: "/about" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);

  const linkStyle = ({ isActive }: { isActive: boolean }) =>
    `px-3 py-2 rounded-lg text-sm font-medium transition ${
      isActive
        ? "bg-purple-50 text-purple-700"
        : "text-gray-600 hover:text-purple-700 hover:bg-gray-50"
    }`;

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="h-16 flex items-center justify-between gap-4">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <div className="w-9 h-9 rounded-xl bg-purple-600 flex items-center justify-center">
              <Sparkles size={21} className="text-white" />
            </div>
            <span className="text-xl font-bold text-purple-700">
              Nexora AI
            </span>
          </Link>

          {/* Desktop navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navigation.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={linkStyle}
                >
                  <span className="flex items-center gap-2">
                    <Icon size={16} />
                    {item.name}
                  </span>
                </NavLink>
              );
            })}

            {/* More menu */}
            <div className="relative">
              <button
                onClick={() => setMoreOpen(!moreOpen)}
                className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-purple-700"
              >
                <MoreHorizontal size={18} />
                More
              </button>

              {moreOpen && (
                <div className="absolute right-0 top-12 w-48 bg-white border border-gray-200 rounded-xl shadow-lg p-2">
                  {moreLinks.map((item) => (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      onClick={() => setMoreOpen(false)}
                      className="block px-3 py-2 text-sm text-gray-600 hover:bg-purple-50 hover:text-purple-700 rounded-lg"
                    >
                      {item.name}
                    </NavLink>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Login and mobile menu */}
          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="hidden sm:flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-purple-700 transition"
            >
              <UserCircle size={17} />
              Login
            </Link>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100"
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile navigation */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-gray-100 py-3 space-y-1">
            {navigation.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileOpen(false)}
                  className={linkStyle}
                >
                  <span className="flex items-center gap-3">
                    <Icon size={18} />
                    {item.name}
                  </span>
                </NavLink>
              );
            })}

            {moreLinks.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setMobileOpen(false)}
                className={linkStyle}
              >
                {item.name}
              </NavLink>
            ))}

            <Link
              to="/login"
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2 text-purple-700 font-medium"
            >
              Login / Sign up
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
