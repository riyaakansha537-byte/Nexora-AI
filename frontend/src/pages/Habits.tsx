
import { useMemo, useState } from "react";
import {
  Plus,
  Check,
  Trash2,
  Pencil,
  Flame,
  Target,
  CalendarDays,
  TrendingUp,
  X,
  Sparkles,
} from "lucide-react";

type Frequency = "Daily" | "Weekdays" | "Weekends";

type Habit = {
  id: number;
  name: string;
  description: string;
  category: string;
  frequency: Frequency;
  completedDates: string[];
};

const today = () => new Date().toISOString().slice(0, 10);

const initialHabits: Habit[] = [
  {
    id: 1,
    name: "Practice DSA",
    description: "Solve coding problems consistently.",
    category: "Learning",
    frequency: "Daily",
    completedDates: [],
  },
  {
    id: 2,
    name: "Read for 30 minutes",
    description: "Read a book or technical material.",
    category: "Personal",
    frequency: "Daily",
    completedDates: [],
  },
  {
    id: 3,
    name: "Work on Nexora AI",
    description: "Make progress on project development.",
    category: "Productivity",
    frequency: "Weekdays",
    completedDates: [],
  },
];

const getPreviousDate = (daysAgo: number) => {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  return date.toISOString().slice(0, 10);
};

const getStreak = (completedDates: string[]) => {
  const completed = new Set(completedDates);
  const date = new Date();
  let streak = 0;

  // Count from today, or yesterday if today is not completed yet.
  if (!completed.has(today())) {
    date.setDate(date.getDate() - 1);
  }

  while (completed.has(date.toISOString().slice(0, 10))) {
    streak++;
    date.setDate(date.getDate() - 1);
  }

  return streak;
};

export default function Habits() {
  const [habits, setHabits] = useState<Habit[]>(initialHabits);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [filter, setFilter] = useState("All");
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: "",
    description: "",
    category: "Learning",
    frequency: "Daily" as Frequency,
  });

  const todayDate = today();

  const completedToday = habits.filter((habit) =>
    habit.completedDates.includes(todayDate)
  ).length;

  const completionRate =
    habits.length === 0
      ? 0
      : Math.round((completedToday / habits.length) * 100);

  const totalStreak = habits.reduce(
    (total, habit) => total + getStreak(habit.completedDates),
    0
  );

  const filteredHabits = useMemo(
    () =>
      filter === "All"
        ? habits
        : habits.filter((habit) => habit.category === filter),
    [habits, filter]
  );

  const toggleHabit = (id: number) => {
    setHabits((previous) =>
      previous.map((habit) => {
        if (habit.id !== id) return habit;

        const isCompleted = habit.completedDates.includes(todayDate);

        return {
          ...habit,
          completedDates: isCompleted
            ? habit.completedDates.filter((date) => date !== todayDate)
            : [...habit.completedDates, todayDate],
        };
      })
    );
  };

  const openAddModal = () => {
    setEditingId(null);
    setError("");
    setForm({
      name: "",
      description: "",
      category: "Learning",
      frequency: "Daily",
    });
    setShowModal(true);
  };

  const openEditModal = (habit: Habit) => {
    setEditingId(habit.id);
    setError("");
    setForm({
      name: habit.name,
      description: habit.description,
      category: habit.category,
      frequency: habit.frequency,
    });
    setShowModal(true);
  };

  const saveHabit = () => {
    if (!form.name.trim()) {
      setError("Please enter a habit name.");
      return;
    }

    if (editingId !== null) {
      setHabits((previous) =>
        previous.map((habit) =>
          habit.id === editingId
            ? { ...habit, ...form }
            : habit
        )
      );
    } else {
      setHabits((previous) => [
        ...previous,
        {
          id: Date.now(),
          ...form,
          completedDates: [],
        },
      ]);
    }

    setShowModal(false);
  };

  const deleteHabit = (id: number) => {
    if (window.confirm("Are you sure you want to delete this habit?")) {
      setHabits((previous) =>
        previous.filter((habit) => habit.id !== id)
      );
    }
  };

  const history = Array.from({ length: 7 }, (_, index) => {
    const date = getPreviousDate(6 - index);
    return {
      date,
      label: new Date(`${date}T12:00:00`).toLocaleDateString("en-IN", {
        weekday: "short",
      }),
      completed: habits.filter((habit) =>
        habit.completedDates.includes(date)
      ).length,
    };
  });

  const categories = [
    "All",
    ...Array.from(new Set(habits.map((habit) => habit.category))),
  ];

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="mb-2 text-sm font-semibold text-purple-600">
              BUILD BETTER ROUTINES
            </p>
            <h1 className="text-3xl font-bold text-slate-900">
              Habit Tracker
            </h1>
            <p className="mt-2 text-slate-500">
              Small consistent actions create meaningful progress.
            </p>
          </div>

          <button
            onClick={openAddModal}
            className="flex items-center justify-center gap-2 rounded-xl bg-purple-600 px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-purple-700"
          >
            <Plus size={19} />
            Add New Habit
          </button>
        </div>

        {/* Statistics */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-sm text-slate-500">Total habits</p>
              <Target className="text-purple-500" size={22} />
            </div>
            <h2 className="text-3xl font-bold text-slate-900">
              {habits.length}
            </h2>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-sm text-slate-500">Completed today</p>
              <Check className="text-green-500" size={22} />
            </div>
            <h2 className="text-3xl font-bold text-slate-900">
              {completedToday}/{habits.length}
            </h2>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-sm text-slate-500">Active streaks</p>
              <Flame className="text-orange-500" size={22} />
            </div>
            <h2 className="text-3xl font-bold text-slate-900">
              {totalStreak}
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Combined days across habits
            </p>
          </div>
        </div>

        {/* Progress banner */}
        <div className="mb-8 rounded-2xl bg-gradient-to-r from-purple-700 to-indigo-600 p-6 text-white shadow-sm sm:p-8">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <div className="mb-2 flex items-center gap-2 text-purple-200">
                <Sparkles size={19} />
                <span className="text-sm font-medium">
                  Your daily consistency
                </span>
              </div>
              <h2 className="text-2xl font-bold">
                {completionRate}% completed today
              </h2>
              <p className="mt-2 text-sm text-purple-100">
                {completedToday} of {habits.length} habits completed.
                Keep going!
              </p>
            </div>

            <div className="h-3 w-full overflow-hidden rounded-full bg-white/20 sm:max-w-xs">
              <div
                className="h-full rounded-full bg-white transition-all"
                style={{ width: `${completionRate}%` }}
              />
            </div>
          </div>
        </div>

        {/* Main content */}
        <div className="grid gap-6 lg:grid-cols-[1fr_320px]">

          {/* Habit list */}
          <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-7">
            <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  My Habits
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Track your daily and weekly routines.
                </p>
              </div>

              <select
                value={filter}
                onChange={(event) => setFilter(event.target.value)}
                className="rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-purple-500"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category === "All" ? "All Categories" : category}
                  </option>
                ))}
              </select>
            </div>

            {filteredHabits.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-300 py-14 text-center">
                <Target
                  className="mx-auto mb-3 text-slate-400"
                  size={36}
                />
                <p className="font-semibold text-slate-700">
                  No habits found
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Add a habit to start tracking your progress.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredHabits.map((habit) => {
                  const isCompleted =
                    habit.completedDates.includes(todayDate);

                  return (
                    <div
                      key={habit.id}
                      className={`rounded-xl border p-4 transition ${
                        isCompleted
                          ? "border-green-200 bg-green-50/50"
                          : "border-slate-100 bg-slate-50/60"
                      }`}
                    >
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-start gap-3">
                          <button
                            onClick={() => toggleHabit(habit.id)}
                            className={`mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border transition ${
                              isCompleted
                                ? "border-green-500 bg-green-500 text-white"
                                : "border-slate-300 bg-white text-transparent hover:border-purple-500"
                            }`}
                            aria-label="Toggle habit completion"
                          >
                            <Check size={17} />
                          </button>

                          <div>
                            <h3
                              className={`font-semibold ${
                                isCompleted
                                  ? "text-slate-400 line-through"
                                  : "text-slate-800"
                              }`}
                            >
                              {habit.name}
                            </h3>

                            <p className="mt-1 text-sm text-slate-500">
                              {habit.description || "No description"}
                            </p>

                            <div className="mt-2 flex flex-wrap gap-2">
                              <span className="rounded-full bg-purple-100 px-3 py-1 text-xs font-medium text-purple-700">
                                {habit.category}
                              </span>
                              <span className="rounded-full bg-slate-200 px-3 py-1 text-xs font-medium text-slate-600">
                                {habit.frequency}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 pl-10 sm:pl-0">
                          <div className="mr-2 flex items-center gap-1 text-sm font-medium text-orange-600">
                            <Flame size={17} />
                            {getStreak(habit.completedDates)} days
                          </div>

                          <button
                            onClick={() => openEditModal(habit)}
                            className="rounded-lg p-2 text-slate-500 hover:bg-purple-100 hover:text-purple-700"
                            aria-label="Edit habit"
                          >
                            <Pencil size={17} />
                          </button>

                          <button
                            onClick={() => deleteHabit(habit.id)}
                            className="rounded-lg p-2 text-slate-500 hover:bg-red-100 hover:text-red-600"
                            aria-label="Delete habit"
                          >
                            <Trash2 size={17} />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* Weekly history */}
          <aside className="space-y-5">
            <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
              <div className="mb-5 flex items-center gap-2">
                <CalendarDays className="text-purple-600" size={21} />
                <h3 className="font-bold text-slate-900">
                  Weekly Activity
                </h3>
              </div>

              <div className="space-y-4">
                {history.map((day) => (
                  <div key={day.date}>
                    <div className="mb-1 flex items-center justify-between text-sm">
                      <span className="font-medium text-slate-600">
                        {day.label}
                      </span>
                      <span className="text-slate-500">
                        {day.completed}/{habits.length}
                      </span>
                    </div>

                    <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-purple-500 transition-all"
                        style={{
                          width: `${
                            habits.length === 0
                              ? 0
                              : (day.completed / habits.length) * 100
                          }%`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-purple-600 p-6 text-white shadow-sm">
              <div className="mb-3 flex items-center gap-2">
                <TrendingUp size={21} />
                <h3 className="font-semibold">Consistency tip</h3>
              </div>
              <p className="text-sm leading-6 text-purple-100">
                Start with small, achievable habits. Consistency matters
                more than perfection.
              </p>
            </div>
          </aside>
        </div>

        {/* Add/Edit modal */}
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
            <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-xl font-bold text-slate-900">
                  {editingId ? "Edit Habit" : "Create a Habit"}
                </h2>

                <button
                  onClick={() => setShowModal(false)}
                  className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                  aria-label="Close modal"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Habit name
                  </label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(event) =>
                      setForm({ ...form, name: event.target.value })
                    }
                    placeholder="e.g. Read for 30 minutes"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Description
                  </label>
                  <textarea
                    value={form.description}
                    onChange={(event) =>
                      setForm({ ...form, description: event.target.value })
                    }
                    placeholder="What do you want to achieve?"
                    rows={3}
                    className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-purple-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Category
                  </label>
                  <select
                    value={form.category}
                    onChange={(event) =>
                      setForm({ ...form, category: event.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-purple-500"
                  >
                    <option>Learning</option>
                    <option>Productivity</option>
                    <option>Health</option>
                    <option>Personal</option>
                    <option>Work</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Frequency
                  </label>
                  <select
                    value={form.frequency}
                    onChange={(event) =>
                      setForm({
                        ...form,
                        frequency: event.target.value as Frequency,
                      })
                    }
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-purple-500"
                  >
                    <option value="Daily">Daily</option>
                    <option value="Weekdays">Weekdays</option>
                    <option value="Weekends">Weekends</option>
                  </select>
                </div>

                {error && (
                  <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                    {error}
                  </p>
                )}

                <div className="flex gap-3 pt-2">
                  <button
                    onClick={() => setShowModal(false)}
                    className="flex-1 rounded-xl border border-slate-200 px-4 py-3 font-medium text-slate-600 hover:bg-slate-50"
                  >
                    Cancel
                  </button>

                  <button
                    onClick={saveHabit}
                    className="flex-1 rounded-xl bg-purple-600 px-4 py-3 font-semibold text-white hover:bg-purple-700"
                  >
                    {editingId ? "Save Changes" : "Create Habit"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
