
import { useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  Check,
  CheckCircle2,
  Circle,
  Clock3,
  Flame,
  ListTodo,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";

interface Task {
  id: number;
  title: string;
  time: string;
  priority: "High" | "Medium" | "Low";
  completed: boolean;
}

const initialTasks: Task[] = [
  {
    id: 1,
    title: "Complete DSA practice",
    time: "09:00 AM",
    priority: "High",
    completed: true,
  },
  {
    id: 2,
    title: "Work on Nexora AI frontend",
    time: "11:00 AM",
    priority: "High",
    completed: false,
  },
  {
    id: 3,
    title: "Study machine learning",
    time: "02:00 PM",
    priority: "Medium",
    completed: false,
  },
  {
    id: 4,
    title: "Review today's progress",
    time: "05:00 PM",
    priority: "Low",
    completed: false,
  },
];

const weeklyData = [
  { day: "Mon", value: 65 },
  { day: "Tue", value: 82 },
  { day: "Wed", value: 48 },
  { day: "Thu", value: 90 },
  { day: "Fri", value: 72 },
  { day: "Sat", value: 55 },
  { day: "Sun", value: 0 },
];

const schedule = [
  { time: "09:00 AM", title: "DSA Practice", type: "Study" },
  { time: "11:00 AM", title: "Project Development", type: "Work" },
  { time: "02:00 PM", title: "Machine Learning", type: "Study" },
  { time: "05:00 PM", title: "Daily Review", type: "Personal" },
];

const priorityStyles = {
  High: "bg-red-50 text-red-600",
  Medium: "bg-amber-50 text-amber-600",
  Low: "bg-green-50 text-green-600",
};

export default function Dashboard() {
  const [tasks, setTasks] = useState(initialTasks);

  const completedTasks = tasks.filter((task) => task.completed).length;
  const progress =
    tasks.length === 0
      ? 0
      : Math.round((completedTasks / tasks.length) * 100);

  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const toggleTask = (id: number) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  return (
    <main className="min-h-screen bg-[#f8f7fc] px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl space-y-8">

        {/* Welcome section */}
        <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="mb-2 text-sm font-medium text-purple-600">
              YOUR PRODUCTIVITY SPACE
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Good day! <span className="text-purple-600">Welcome back.</span>
            </h1>
            <p className="mt-2 text-gray-500">
              Make today count. Here's your productivity overview.
            </p>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-gray-100 bg-white px-4 py-3 shadow-sm">
            <div className="rounded-xl bg-purple-50 p-3 text-purple-600">
              <CalendarDays size={21} />
            </div>
            <div>
              <p className="text-xs text-gray-400">Today</p>
              <p className="text-sm font-semibold text-gray-800">{today}</p>
            </div>
          </div>
        </section>

        {/* Statistics */}
        <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Tasks"
            value={tasks.length.toString()}
            subtitle="Tasks planned today"
            icon={<ListTodo size={21} />}
            iconBg="bg-purple-100 text-purple-600"
          />

          <StatCard
            title="Completed"
            value={completedTasks.toString()}
            subtitle={`${progress}% of today's tasks`}
            icon={<CheckCircle2 size={21} />}
            iconBg="bg-green-100 text-green-600"
          />

          <StatCard
            title="Remaining"
            value={(tasks.length - completedTasks).toString()}
            subtitle="Tasks left for today"
            icon={<Clock3 size={21} />}
            iconBg="bg-orange-100 text-orange-600"
          />

          <StatCard
            title="Focus Streak"
            value="5 days"
            subtitle="Keep your momentum!"
            icon={<Flame size={21} />}
            iconBg="bg-pink-100 text-pink-600"
          />
        </section>

        {/* Main dashboard grid */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">

          {/* Tasks */}
          <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm lg:col-span-2">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  Today's Tasks
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Stay focused on what matters.
                </p>
              </div>
              <span className="rounded-full bg-purple-50 px-3 py-1 text-sm font-semibold text-purple-600">
                {completedTasks}/{tasks.length} done
              </span>
            </div>

            {/* Progress bar */}
            <div className="mt-6">
              <div className="mb-2 flex justify-between text-sm">
                <span className="font-medium text-gray-600">
                  Daily progress
                </span>
                <span className="font-bold text-purple-600">
                  {progress}%
                </span>
              </div>
              <div className="h-2.5 overflow-hidden rounded-full bg-gray-100">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-purple-500 to-violet-400 transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* Task list */}
            <div className="mt-6 space-y-3">
              {tasks.map((task) => (
                <div
                  key={task.id}
                  className={`flex items-center gap-3 rounded-2xl border p-4 transition ${
                    task.completed
                      ? "border-green-100 bg-green-50/40"
                      : "border-gray-100 hover:border-purple-200 hover:bg-purple-50/30"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleTask(task.id)}
                    aria-label={
                      task.completed
                        ? `Mark ${task.title} incomplete`
                        : `Complete ${task.title}`
                    }
                    className={`shrink-0 ${
                      task.completed ? "text-green-500" : "text-gray-300 hover:text-purple-500"
                    }`}
                  >
                    {task.completed ? (
                      <CheckCircle2 size={23} />
                    ) : (
                      <Circle size={23} />
                    )}
                  </button>

                  <div className="min-w-0 flex-1">
                    <p
                      className={`truncate text-sm font-semibold ${
                        task.completed
                          ? "text-gray-400 line-through"
                          : "text-gray-800"
                      }`}
                    >
                      {task.title}
                    </p>
                    <p className="mt-1 text-xs text-gray-400">
                      {task.time}
                    </p>
                  </div>

                  <span
                    className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
                      priorityStyles[task.priority]
                    }`}
                  >
                    {task.priority}
                  </span>
                </div>
              ))}
            </div>

            <p className="mt-5 text-xs text-gray-400">
              Demo tasks: changes are temporary and reset when the page reloads.
            </p>
          </div>

          {/* AI insights */}
          <div className="rounded-3xl bg-gradient-to-br from-purple-700 via-purple-600 to-indigo-600 p-6 text-white shadow-lg shadow-purple-200">
            <div className="flex items-center gap-2">
              <div className="rounded-xl bg-white/15 p-2">
                <Sparkles size={21} />
              </div>
              <span className="text-sm font-semibold">Nexora Intelligence</span>
            </div>

            <h2 className="mt-7 text-2xl font-bold">
              Make your day more productive.
            </h2>
            <p className="mt-3 text-sm leading-6 text-purple-100">
              Your productivity companion will help you identify priorities,
              organize your schedule and make better use of your time.
            </p>

            <div className="mt-7 rounded-2xl border border-white/15 bg-white/10 p-4">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <Target size={18} />
                Today's suggestion
              </div>
              <p className="mt-3 text-sm leading-6 text-purple-50">
                Start with your high-priority project development task.
                Keep a short break between focused study sessions.
              </p>
            </div>

            <p className="mt-5 text-xs text-purple-200">
              Illustrative suggestion · AI integration coming soon
            </p>
          </div>
        </section>

        {/* Weekly productivity and schedule */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">

          {/* Weekly chart */}
          <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  Weekly Activity
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Your illustrative productivity overview
                </p>
              </div>
              <div className="rounded-xl bg-purple-50 p-3 text-purple-600">
                <TrendingUp size={21} />
              </div>
            </div>

            <div className="mt-8 flex h-44 items-end justify-between gap-3">
              {weeklyData.map((item) => (
                <div
                  key={item.day}
                  className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                >
                  <div className="flex h-full w-full items-end justify-center">
                    <div
                      className={`w-full max-w-9 rounded-t-lg transition-all ${
                        item.day === "Sun"
                          ? "bg-gray-100"
                          : "bg-gradient-to-t from-purple-600 to-violet-400"
                      }`}
                      style={{ height: `${Math.max(item.value, 3)}%` }}
                      title={`${item.value}%`}
                    />
                  </div>
                  <span className="text-xs font-medium text-gray-400">
                    {item.day}
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs text-gray-400">
              Sample data for interface preview, not actual tracked activity.
            </p>
          </div>

          {/* Schedule */}
          <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  Today's Schedule
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Your planned activities
                </p>
              </div>
              <CalendarDays className="text-purple-600" size={22} />
            </div>

            <div className="mt-6 space-y-5">
              {schedule.map((item, index) => (
                <div key={item.time} className="flex gap-4">
                  <span className="w-20 shrink-0 pt-1 text-xs font-semibold text-gray-400">
                    {item.time}
                  </span>

                  <div className="relative flex flex-1 gap-3 border-l-2 border-purple-100 pl-4">
                    <div className="absolute -left-[5px] top-1 h-2 w-2 rounded-full bg-purple-500" />
                    <div>
                      <p className="text-sm font-semibold text-gray-800">
                        {item.title}
                      </p>
                      <span className="mt-1 inline-block rounded-md bg-purple-50 px-2 py-1 text-xs text-purple-600">
                        {item.type}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-5 text-xs text-gray-400">
              Sample schedule for interface preview.
            </p>
          </div>
        </section>

        {/* Bottom motivation card */}
        <section className="flex flex-col items-start justify-between gap-4 rounded-3xl border border-purple-100 bg-purple-50/70 p-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <div className="rounded-2xl bg-white p-3 text-purple-600 shadow-sm">
              <Check size={24} />
            </div>
            <div>
              <h3 className="font-bold text-gray-900">
                Small steps lead to big achievements.
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                Keep showing up and make progress every day.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-sm font-semibold text-purple-600">
            <span>Stay consistent</span>
            <ArrowRight size={17} />
          </div>
        </section>

      </div>
    </main>
  );
}

interface StatCardProps {
  title: string;
  value: string;
  subtitle: string;
  icon: React.ReactNode;
  iconBg: string;
}

function StatCard({
  title,
  value,
  subtitle,
  icon,
  iconBg,
}: StatCardProps) {
  return (
    <div className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500">{title}</p>
          <h3 className="mt-3 text-3xl font-bold text-gray-900">{value}</h3>
        </div>
        <div className={`rounded-2xl p-3 ${iconBg}`}>{icon}</div>
      </div>
      <p className="mt-3 text-xs text-gray-400">{subtitle}</p>
    </div>
  );
}
