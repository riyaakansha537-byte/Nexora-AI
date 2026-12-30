
import { useMemo, useState } from "react";
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Plus,
  Pencil,
  Trash2,
  Check,
  X,
  AlertTriangle,
  BookOpen,
  BriefcaseBusiness,
  Coffee,
  User,
} from "lucide-react";

type Category = "Study" | "Work" | "Personal" | "Break";

type Activity = {
  id: number;
  title: string;
  date: string;
  startTime: string;
  endTime: string;
  category: Category;
  completed: boolean;
};

const initialActivities: Activity[] = [
  {
    id: 1,
    title: "DSA Practice",
    date: new Date().toISOString().slice(0, 10),
    startTime: "08:00",
    endTime: "09:30",
    category: "Study",
    completed: true,
  },
  {
    id: 2,
    title: "Project Development",
    date: new Date().toISOString().slice(0, 10),
    startTime: "10:00",
    endTime: "12:00",
    category: "Work",
    completed: false,
  },
  {
    id: 3,
    title: "Lunch Break",
    date: new Date().toISOString().slice(0, 10),
    startTime: "12:00",
    endTime: "13:00",
    category: "Break",
    completed: false,
  },
  {
    id: 4,
    title: "Placement Preparation",
    date: new Date().toISOString().slice(0, 10),
    startTime: "14:00",
    endTime: "15:30",
    category: "Study",
    completed: false,
  },
];

const categories: Category[] = ["Study", "Work", "Personal", "Break"];

const categoryStyles: Record<Category, string> = {
  Study: "bg-blue-100 text-blue-700 border-blue-200",
  Work: "bg-purple-100 text-purple-700 border-purple-200",
  Personal: "bg-pink-100 text-pink-700 border-pink-200",
  Break: "bg-amber-100 text-amber-700 border-amber-200",
};

const categoryIcons = {
  Study: BookOpen,
  Work: BriefcaseBusiness,
  Personal: User,
  Break: Coffee,
};

const toMinutes = (time: string) => {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
};

const formatDate = (date: string) =>
  new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

export default function Planner() {
  const today = new Date().toISOString().slice(0, 10);

  const [activities, setActivities] = useState<Activity[]>(initialActivities);
  const [selectedDate, setSelectedDate] = useState(today);
  const [view, setView] = useState<"day" | "week">("day");
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    title: "",
    date: today,
    startTime: "09:00",
    endTime: "10:00",
    category: "Study" as Category,
  });

  const dailyActivities = useMemo(
    () =>
      activities
        .filter((activity) => activity.date === selectedDate)
        .sort((a, b) => a.startTime.localeCompare(b.startTime)),
    [activities, selectedDate]
  );

  const completedCount = dailyActivities.filter(
    (activity) => activity.completed
  ).length;

  const progress =
    dailyActivities.length === 0
      ? 0
      : Math.round((completedCount / dailyActivities.length) * 100);

  const totalMinutes = dailyActivities.reduce(
    (total, activity) =>
      total + toMinutes(activity.endTime) - toMinutes(activity.startTime),
    0
  );

  const changeDate = (days: number) => {
    const date = new Date(`${selectedDate}T12:00:00`);
    date.setDate(date.getDate() + days);
    setSelectedDate(date.toISOString().slice(0, 10));
  };

  const openAddModal = () => {
    setEditingId(null);
    setError("");
    setForm({
      title: "",
      date: selectedDate,
      startTime: "09:00",
      endTime: "10:00",
      category: "Study",
    });
    setShowModal(true);
  };

  const openEditModal = (activity: Activity) => {
    setEditingId(activity.id);
    setError("");
    setForm({
      title: activity.title,
      date: activity.date,
      startTime: activity.startTime,
      endTime: activity.endTime,
      category: activity.category,
    });
    setShowModal(true);
  };

  const saveActivity = () => {
    if (!form.title.trim()) {
      setError("Please enter an activity name.");
      return;
    }

    if (toMinutes(form.endTime) <= toMinutes(form.startTime)) {
      setError("End time must be later than start time.");
      return;
    }

    const hasConflict = activities.some((activity) => {
      if (activity.id === editingId || activity.date !== form.date) {
        return false;
      }

      return (
        toMinutes(form.startTime) < toMinutes(activity.endTime) &&
        toMinutes(form.endTime) > toMinutes(activity.startTime)
      );
    });

    if (hasConflict) {
      setError("This activity overlaps with another scheduled activity.");
      return;
    }

    if (editingId !== null) {
      setActivities((previous) =>
        previous.map((activity) =>
          activity.id === editingId
            ? { ...activity, ...form }
            : activity
        )
      );
    } else {
      setActivities((previous) => [
        ...previous,
        {
          id: Date.now(),
          ...form,
          completed: false,
        },
      ]);
    }

    setSelectedDate(form.date);
    setShowModal(false);
  };

  const toggleComplete = (id: number) => {
    setActivities((previous) =>
      previous.map((activity) =>
        activity.id === id
          ? { ...activity, completed: !activity.completed }
          : activity
      )
    );
  };

  const deleteActivity = (id: number) => {
    if (window.confirm("Delete this activity?")) {
      setActivities((previous) =>
        previous.filter((activity) => activity.id !== id)
      );
    }
  };

  const weekDates = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(`${selectedDate}T12:00:00`);
    const mondayOffset = (date.getDay() + 6) % 7;
    date.setDate(date.getDate() - mondayOffset + index);
    return date.toISOString().slice(0, 10);
  });

  const formatTime = (time: string) =>
    new Date(`2000-01-01T${time}:00`).toLocaleTimeString("en-IN", {
      hour: "numeric",
      minute: "2-digit",
    });

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="mb-2 text-sm font-medium text-purple-600">
              ORGANIZE YOUR TIME
            </p>
            <h1 className="text-3xl font-bold text-slate-900">
              Daily Planner
            </h1>
            <p className="mt-2 text-slate-500">
              Design your day and make time for what matters.
            </p>
          </div>

          <button
            onClick={openAddModal}
            className="flex items-center justify-center gap-2 rounded-xl bg-purple-600 px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-purple-700"
          >
            <Plus size={19} />
            Add Activity
          </button>
        </div>

        {/* Statistics */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-sm text-slate-500">Scheduled activities</p>
              <CalendarDays className="text-purple-500" size={21} />
            </div>
            <h2 className="text-3xl font-bold text-slate-900">
              {dailyActivities.length}
            </h2>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-sm text-slate-500">Completed activities</p>
              <Check className="text-green-500" size={21} />
            </div>
            <h2 className="text-3xl font-bold text-slate-900">
              {completedCount}
            </h2>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-sm text-slate-500">Scheduled hours</p>
              <Clock3 className="text-blue-500" size={21} />
            </div>
            <h2 className="text-3xl font-bold text-slate-900">
              {(totalMinutes / 60).toFixed(1)}h
            </h2>
          </div>
        </div>

        {/* Date and view controls */}
        <div className="mb-6 flex flex-col justify-between gap-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <button
              onClick={() => changeDate(-1)}
              className="rounded-lg border border-slate-200 p-2 hover:bg-slate-50"
              aria-label="Previous day"
            >
              <ChevronLeft size={19} />
            </button>

            <div>
              <h2 className="font-semibold text-slate-900">
                {formatDate(selectedDate)}
              </h2>
              <button
                onClick={() => setSelectedDate(today)}
                className="text-sm text-purple-600 hover:underline"
              >
                Go to today
              </button>
            </div>

            <button
              onClick={() => changeDate(1)}
              className="rounded-lg border border-slate-200 p-2 hover:bg-slate-50"
              aria-label="Next day"
            >
              <ChevronRight size={19} />
            </button>
          </div>

          <div className="flex w-fit rounded-xl bg-slate-100 p-1">
            <button
              onClick={() => setView("day")}
              className={`rounded-lg px-5 py-2 text-sm font-medium ${
                view === "day"
                  ? "bg-white text-purple-700 shadow-sm"
                  : "text-slate-500"
              }`}
            >
              Day
            </button>
            <button
              onClick={() => setView("week")}
              className={`rounded-lg px-5 py-2 text-sm font-medium ${
                view === "week"
                  ? "bg-white text-purple-700 shadow-sm"
                  : "text-slate-500"
              }`}
            >
              Week
            </button>
          </div>
        </div>

        {/* Weekly view */}
        {view === "week" && (
          <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
            {weekDates.map((date) => {
              const dayActivities = activities.filter(
                (activity) => activity.date === date
              );
              const dayCompleted = dayActivities.filter(
                (activity) => activity.completed
              ).length;

              return (
                <button
                  key={date}
                  onClick={() => {
                    setSelectedDate(date);
                    setView("day");
                  }}
                  className={`rounded-2xl border p-4 text-left transition hover:border-purple-300 ${
                    selectedDate === date
                      ? "border-purple-500 bg-purple-50"
                      : "border-slate-100 bg-white"
                  }`}
                >
                  <p className="text-xs text-slate-500">
                    {new Date(`${date}T12:00:00`).toLocaleDateString(
                      "en-IN",
                      { weekday: "short" }
                    )}
                  </p>
                  <p className="my-2 text-xl font-bold text-slate-900">
                    {new Date(`${date}T12:00:00`).getDate()}
                  </p>
                  <p className="text-xs text-slate-500">
                    {dayActivities.length} activities
                  </p>
                  <p className="mt-1 text-xs text-green-600">
                    {dayCompleted} completed
                  </p>
                </button>
              );
            })}
          </div>
        )}

        {/* Daily schedule */}
        <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
          <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-7">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Your Schedule
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Your planned activities for the selected day.
                </p>
              </div>
              <CalendarDays className="text-purple-500" size={23} />
            </div>

            {dailyActivities.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-300 py-14 text-center">
                <CalendarDays
                  className="mx-auto mb-3 text-slate-400"
                  size={35}
                />
                <p className="font-medium text-slate-700">
                  No activities planned
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Add an activity to organize your day.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {dailyActivities.map((activity) => {
                  const Icon = categoryIcons[activity.category];

                  return (
                    <div
                      key={activity.id}
                      className={`rounded-xl border p-4 transition ${
                        activity.completed
                          ? "border-green-100 bg-green-50/40"
                          : "border-slate-100 bg-slate-50/70"
                      }`}
                    >
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-start gap-3">
                          <button
                            onClick={() => toggleComplete(activity.id)}
                            className={`mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${
                              activity.completed
                                ? "border-green-500 bg-green-500 text-white"
                                : "border-slate-300 bg-white text-transparent"
                            }`}
                            aria-label="Toggle completion"
                          >
                            <Check size={14} />
                          </button>

                          <div>
                            <h3
                              className={`font-semibold ${
                                activity.completed
                                  ? "text-slate-400 line-through"
                                  : "text-slate-800"
                              }`}
                            >
                              {activity.title}
                            </h3>

                            <p className="mt-1 flex items-center gap-1 text-sm text-slate-500">
                              <Clock3 size={14} />
                              {formatTime(activity.startTime)} –{" "}
                              {formatTime(activity.endTime)}
                            </p>

                            <span
                              className={`mt-2 inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-medium ${categoryStyles[activity.category]}`}
                            >
                              <Icon size={13} />
                              {activity.category}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 pl-9 sm:pl-0">
                          <button
                            onClick={() => openEditModal(activity)}
                            className="rounded-lg p-2 text-slate-500 hover:bg-purple-100 hover:text-purple-700"
                            aria-label="Edit activity"
                          >
                            <Pencil size={17} />
                          </button>
                          <button
                            onClick={() => deleteActivity(activity.id)}
                            className="rounded-lg p-2 text-slate-500 hover:bg-red-100 hover:text-red-600"
                            aria-label="Delete activity"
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

          {/* Progress panel */}
          <aside className="space-y-5">
            <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
              <h3 className="font-bold text-slate-900">Daily Progress</h3>
              <p className="mt-1 text-sm text-slate-500">
                Keep moving towards your goals.
              </p>

              <div className="my-6 flex items-center justify-center">
                <div
                  className="flex h-36 w-36 items-center justify-center rounded-full"
                  style={{
                    background: `conic-gradient(#9333ea ${progress}%, #f1f5f9 ${progress}% 100%)`,
                  }}
                >
                  <div className="flex h-28 w-28 flex-col items-center justify-center rounded-full bg-white">
                    <span className="text-3xl font-bold text-slate-900">
                      {progress}%
                    </span>
                    <span className="text-xs text-slate-500">Completed</span>
                  </div>
                </div>
              </div>

              <p className="text-center text-sm text-slate-600">
                {completedCount} of {dailyActivities.length} activities done
              </p>
            </div>

            <div className="rounded-2xl bg-purple-600 p-6 text-white shadow-sm">
              <div className="mb-3 flex items-center gap-2">
                <Clock3 size={20} />
                <h3 className="font-semibold">A little reminder</h3>
              </div>
              <p className="text-sm leading-6 text-purple-100">
                A productive day isn't about doing everything. Focus on making
                meaningful progress on what matters most.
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
                  {editingId ? "Edit Activity" : "Add Activity"}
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
                    Activity name
                  </label>
                  <input
                    type="text"
                    value={form.title}
                    onChange={(event) =>
                      setForm({ ...form, title: event.target.value })
                    }
                    placeholder="e.g. Study DSA"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Date
                  </label>
                  <input
                    type="date"
                    value={form.date}
                    onChange={(event) =>
                      setForm({ ...form, date: event.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-purple-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                      Start time
                    </label>
                    <input
                      type="time"
                      value={form.startTime}
                      onChange={(event) =>
                        setForm({ ...form, startTime: event.target.value })
                      }
                      className="w-full rounded-xl border border-slate-200 px-3 py-3 outline-none focus:border-purple-500"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                      End time
                    </label>
                    <input
                      type="time"
                      value={form.endTime}
                      onChange={(event) =>
                        setForm({ ...form, endTime: event.target.value })
                      }
                      className="w-full rounded-xl border border-slate-200 px-3 py-3 outline-none focus:border-purple-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Category
                  </label>
                  <select
                    value={form.category}
                    onChange={(event) =>
                      setForm({
                        ...form,
                        category: event.target.value as Category,
                      })
                    }
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-purple-500"
                  >
                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>

                {error && (
                  <div className="flex items-start gap-2 rounded-xl bg-red-50 p-3 text-sm text-red-600">
                    <AlertTriangle size={18} className="shrink-0" />
                    {error}
                  </div>
                )}

                <div className="flex gap-3 pt-2">
                  <button
                    onClick={() => setShowModal(false)}
                    className="flex-1 rounded-xl border border-slate-200 px-4 py-3 font-medium text-slate-600 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={saveActivity}
                    className="flex-1 rounded-xl bg-purple-600 px-4 py-3 font-semibold text-white hover:bg-purple-700"
                  >
                    {editingId ? "Save Changes" : "Add Activity"}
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
