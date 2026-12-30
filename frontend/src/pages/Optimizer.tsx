
import { useState } from "react";
import {
  Sparkles,
  CalendarDays,
  Clock3,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  RefreshCw,
  Lightbulb,
  XCircle,
  TrendingUp,
  Brain,
} from "lucide-react";

type Suggestion = {
  id: number;
  title: string;
  reason: string;
  originalTime: string;
  suggestedTime: string;
  priority: "High" | "Medium" | "Low";
  status: "pending" | "approved" | "rejected";
};

const initialSuggestions: Suggestion[] = [
  {
    id: 1,
    title: "DSA Practice",
    reason:
      "Your high-priority problem-solving session should be scheduled when you have more uninterrupted time.",
    originalTime: "10:00 AM - 11:00 AM",
    suggestedTime: "08:00 AM - 09:00 AM",
    priority: "High",
    status: "pending",
  },
  {
    id: 2,
    title: "Project Development",
    reason:
      "Moving this session after your study block creates a more consistent work period.",
    originalTime: "12:00 PM - 01:00 PM",
    suggestedTime: "11:00 AM - 12:00 PM",
    priority: "High",
    status: "pending",
  },
  {
    id: 3,
    title: "Revision",
    reason:
      "A shorter revision session in the afternoon can help maintain your learning consistency.",
    originalTime: "04:00 PM - 05:30 PM",
    suggestedTime: "03:00 PM - 04:30 PM",
    priority: "Medium",
    status: "pending",
  },
];

export default function Optimizer() {
  const [suggestions, setSuggestions] =
    useState<Suggestion[]>(initialSuggestions);

  const [analyzed, setAnalyzed] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showAll, setShowAll] = useState(false);

  const pendingCount = suggestions.filter(
    (item) => item.status === "pending"
  ).length;

  const approvedCount = suggestions.filter(
    (item) => item.status === "approved"
  ).length;

  const rejectedCount = suggestions.filter(
    (item) => item.status === "rejected"
  ).length;

  const handleAnalyze = () => {
    setIsAnalyzing(true);
    setAnalyzed(false);

    // Simulated analysis for the frontend prototype.
    setTimeout(() => {
      setIsAnalyzing(false);
      setAnalyzed(true);
    }, 1200);
  };

  const updateSuggestion = (
    id: number,
    status: "approved" | "rejected"
  ) => {
    setSuggestions((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, status } : item
      )
    );
  };

  const resetSuggestions = () => {
    setSuggestions(initialSuggestions);
    setAnalyzed(false);
    setShowAll(false);
  };

  const visibleSuggestions = showAll
    ? suggestions
    : suggestions.filter((item) => item.status === "pending");

  const priorityStyles = {
    High: "bg-red-50 text-red-600",
    Medium: "bg-amber-50 text-amber-700",
    Low: "bg-green-50 text-green-700",
  };

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="mb-2 text-sm font-semibold text-purple-600">
              INTELLIGENT PLANNING
            </p>
            <h1 className="text-3xl font-bold text-slate-900">
              AI Schedule Optimizer
            </h1>
            <p className="mt-2 text-slate-500">
              Find a smarter way to organize your day.
            </p>
          </div>

          <button
            onClick={handleAnalyze}
            disabled={isAnalyzing}
            className="flex items-center justify-center gap-2 rounded-xl bg-purple-600 px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isAnalyzing ? (
              <RefreshCw className="animate-spin" size={19} />
            ) : (
              <Sparkles size={19} />
            )}
            {isAnalyzing ? "Analyzing..." : "Analyze My Schedule"}
          </button>
        </div>

        {/* Intro banner */}
        <div className="mb-8 overflow-hidden rounded-2xl bg-gradient-to-r from-purple-700 to-indigo-600 p-6 text-white shadow-sm sm:p-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <div className="mb-3 flex items-center gap-2 text-purple-200">
                <Brain size={20} />
                <span className="text-sm font-medium">
                  Your productivity assistant
                </span>
              </div>
              <h2 className="text-2xl font-bold">
                Make every hour count.
              </h2>
              <p className="mt-3 text-sm leading-6 text-purple-100">
                Nexora analyzes your priorities, available time and
                planned activities to help you build a more balanced
                schedule.
              </p>
            </div>

            <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl bg-white/15">
              <Sparkles size={48} />
            </div>
          </div>
        </div>

        {/* Statistics */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-sm text-slate-500">Pending suggestions</p>
              <Lightbulb className="text-amber-500" size={21} />
            </div>
            <h2 className="text-3xl font-bold text-slate-900">
              {pendingCount}
            </h2>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-sm text-slate-500">Approved changes</p>
              <CheckCircle2 className="text-green-500" size={21} />
            </div>
            <h2 className="text-3xl font-bold text-slate-900">
              {approvedCount}
            </h2>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-sm text-slate-500">Rejected changes</p>
              <XCircle className="text-red-500" size={21} />
            </div>
            <h2 className="text-3xl font-bold text-slate-900">
              {rejectedCount}
            </h2>
          </div>
        </div>

        {/* Analysis status */}
        {analyzed && (
          <div className="mb-6 flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-4">
            <CheckCircle2
              className="mt-0.5 shrink-0 text-green-600"
              size={20}
            />
            <div>
              <p className="font-semibold text-green-800">
                Demo analysis completed!
              </p>
              <p className="mt-1 text-sm text-green-700">
                Sample suggestions are ready for your review. These
                recommendations are illustrative and are not generated
                by a live AI model yet.
              </p>
            </div>
          </div>
        )}

        {/* Main content */}
        <div className="grid gap-6 lg:grid-cols-[1fr_300px]">

          {/* Suggestions */}
          <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-7">
            <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Optimization Suggestions
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Review proposed changes before applying them.
                </p>
              </div>

              <button
                onClick={() => setShowAll(!showAll)}
                className="text-sm font-semibold text-purple-600 hover:underline"
              >
                {showAll ? "Show pending only" : "View all"}
              </button>
            </div>

            {visibleSuggestions.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-300 py-14 text-center">
                <CheckCircle2
                  className="mx-auto mb-3 text-green-500"
                  size={36}
                />
                <p className="font-semibold text-slate-700">
                  No pending suggestions
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  You have reviewed all available suggestions.
                </p>
              </div>
            ) : (
              <div className="space-y-5">
                {visibleSuggestions.map((suggestion) => (
                  <div
                    key={suggestion.id}
                    className="rounded-xl border border-slate-200 p-4 sm:p-5"
                  >
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-bold text-slate-800">
                        {suggestion.title}
                      </h3>

                      <div className="flex items-center gap-2">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${priorityStyles[suggestion.priority]}`}
                        >
                          {suggestion.priority} priority
                        </span>

                        {suggestion.status !== "pending" && (
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold ${
                              suggestion.status === "approved"
                                ? "bg-green-100 text-green-700"
                                : "bg-red-100 text-red-700"
                            }`}
                          >
                            {suggestion.status}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="mb-4 grid gap-3 sm:grid-cols-[1fr_auto_1fr] sm:items-center">
                      <div className="rounded-xl bg-slate-50 p-3">
                        <p className="mb-2 text-xs font-medium text-slate-500">
                          CURRENT TIME
                        </p>
                        <p className="font-semibold text-slate-700">
                          {suggestion.originalTime}
                        </p>
                      </div>

                      <ArrowRight
                        className="mx-auto hidden text-purple-500 sm:block"
                        size={22}
                      />

                      <div className="rounded-xl bg-purple-50 p-3">
                        <p className="mb-2 text-xs font-medium text-purple-600">
                          SUGGESTED TIME
                        </p>
                        <p className="font-semibold text-purple-800">
                          {suggestion.suggestedTime}
                        </p>
                      </div>
                    </div>

                    <div className="mb-4 flex items-start gap-2 rounded-lg bg-amber-50 p-3">
                      <Lightbulb
                        className="mt-0.5 shrink-0 text-amber-600"
                        size={17}
                      />
                      <p className="text-sm leading-5 text-slate-600">
                        {suggestion.reason}
                      </p>
                    </div>

                    {suggestion.status === "pending" && (
                      <div className="flex flex-wrap gap-3">
                        <button
                          onClick={() =>
                            updateSuggestion(suggestion.id, "approved")
                          }
                          className="flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white hover:bg-green-700"
                        >
                          <CheckCircle2 size={16} />
                          Approve
                        </button>

                        <button
                          onClick={() =>
                            updateSuggestion(suggestion.id, "rejected")
                          }
                          className="flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                        >
                          <XCircle size={16} />
                          Reject
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Sidebar */}
          <aside className="space-y-5">
            <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
              <div className="mb-4 flex items-center gap-2">
                <TrendingUp className="text-purple-600" size={21} />
                <h3 className="font-bold text-slate-900">
                  Optimization Overview
                </h3>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-500">Total suggestions</span>
                  <span className="font-semibold text-slate-800">
                    {suggestions.length}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-500">Reviewed</span>
                  <span className="font-semibold text-slate-800">
                    {approvedCount + rejectedCount}
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-purple-600 transition-all"
                    style={{
                      width: `${
                        suggestions.length === 0
                          ? 0
                          : ((approvedCount + rejectedCount) /
                              suggestions.length) *
                            100
                      }%`,
                    }}
                  />
                </div>
                <p className="text-xs text-slate-500">
                  {suggestions.length === 0
                    ? 0
                    : Math.round(
                        ((approvedCount + rejectedCount) /
                          suggestions.length) *
                          100
                      )}
                  % suggestions reviewed
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-amber-100 bg-amber-50 p-5">
              <div className="mb-3 flex items-center gap-2">
                <AlertTriangle className="text-amber-600" size={20} />
                <h3 className="font-semibold text-amber-900">
                  Before you apply
                </h3>
              </div>
              <p className="text-sm leading-6 text-amber-800">
                Review each suggested time carefully. Your schedule should
                always reflect your actual availability and preferences.
              </p>
            </div>

            <button
              onClick={resetSuggestions}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
            >
              <RefreshCw size={16} />
              Reset demo suggestions
            </button>
          </aside>
        </div>

        {/* Footer note */}
        <div className="mt-6 flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4">
          <CalendarDays
            className="mt-0.5 shrink-0 text-blue-600"
            size={20}
          />
          <p className="text-sm leading-6 text-blue-800">
            <strong>Prototype note:</strong> Approving or rejecting a
            suggestion currently changes its review status only. It does not
            modify your Daily Planner. Live AI analysis and applying validated
            schedule changes will be implemented with the backend integration.
          </p>
        </div>
      </div>
    </main>
  );
}
