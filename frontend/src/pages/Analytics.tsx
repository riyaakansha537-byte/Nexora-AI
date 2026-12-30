
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Legend,
} from "recharts";

import {
  TrendingUp,
  CheckCircle2,
  Clock3,
  Target,
  CalendarDays,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

// Illustrative prototype data.
// Later, these values will come from the backend database.

const weeklyProductivity = [
  { day: "Mon", completed: 5, planned: 7 },
  { day: "Tue", completed: 7, planned: 8 },
  { day: "Wed", completed: 4, planned: 6 },
  { day: "Thu", completed: 8, planned: 9 },
  { day: "Fri", completed: 6, planned: 8 },
  { day: "Sat", completed: 9, planned: 10 },
  { day: "Sun", completed: 5, planned: 7 },
];

const taskDistribution = [
  { name: "Completed", value: 24 },
  { name: "Pending", value: 10 },
  { name: "Overdue", value: 4 },
];

const timeDistribution = [
  { name: "Study", value: 12 },
  { name: "Work", value: 9 },
  { name: "Personal", value: 5 },
  { name: "Break", value: 4 },
];

const habitData = [
  { day: "Mon", completion: 80 },
  { day: "Tue", completion: 90 },
  { day: "Wed", completion: 60 },
  { day: "Thu", completion: 85 },
  { day: "Fri", completion: 75 },
  { day: "Sat", completion: 95 },
  { day: "Sun", completion: 70 },
];

const taskColors = ["#16A34A", "#9333EA", "#EF4444"];
const timeColors = ["#9333EA", "#3B82F6", "#EC4899", "#F59E0B"];

const CustomTooltip = ({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{ name: string; value: number; color: string }>;
  label?: string;
}) => {
  if (!active || !payload || payload.length === 0) return null;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-lg">
      {label && (
        <p className="mb-2 text-sm font-semibold text-slate-800">
          {label}
        </p>
      )}
      {payload.map((item, index) => (
        <p
          key={`${item.name}-${index}`}
          className="text-sm text-slate-600"
        >
          <span
            className="mr-2 inline-block h-2 w-2 rounded-full"
            style={{ backgroundColor: item.color }}
          />
          {item.name}: {item.value}
        </p>
      ))}
    </div>
  );
};

export default function Analytics() {
  const totalTasks = 38;
  const completedTasks = 24;
  const pendingTasks = 10;
  const overdueTasks = 4;

  const completionRate = Math.round(
    (completedTasks / totalTasks) * 100
  );

  const totalHours = timeDistribution.reduce(
    (total, item) => total + item.value,
    0
  );

  const averageHabitCompletion = Math.round(
    habitData.reduce((total, item) => total + item.completion, 0) /
      habitData.length
  );

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="mb-2 text-sm font-semibold text-purple-600">
              MEASURE YOUR PROGRESS
            </p>

            <h1 className="text-3xl font-bold text-slate-900">
              Productivity Analytics
            </h1>

            <p className="mt-2 text-slate-500">
              Understand your productivity and improve your daily routines.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-600 shadow-sm">
            <CalendarDays size={18} className="text-purple-600" />
            Weekly Overview
          </div>
        </div>

        {/* Overview cards */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm text-slate-500">Tasks Completed</p>
              <CheckCircle2 className="text-green-500" size={22} />
            </div>

            <h2 className="text-3xl font-bold text-slate-900">
              {completedTasks}
            </h2>

            <p className="mt-2 text-xs text-slate-500">
              Out of {totalTasks} total tasks
            </p>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm text-slate-500">Completion Rate</p>
              <TrendingUp className="text-purple-500" size={22} />
            </div>

            <h2 className="text-3xl font-bold text-slate-900">
              {completionRate}%
            </h2>

            <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-purple-600"
                style={{ width: `${completionRate}%` }}
              />
            </div>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm text-slate-500">Tracked Time</p>
              <Clock3 className="text-blue-500" size={22} />
            </div>

            <h2 className="text-3xl font-bold text-slate-900">
              {totalHours}h
            </h2>

            <p className="mt-2 text-xs text-slate-500">
              Across all activity categories
            </p>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm text-slate-500">Habit Consistency</p>
              <Target className="text-orange-500" size={22} />
            </div>

            <h2 className="text-3xl font-bold text-slate-900">
              {averageHabitCompletion}%
            </h2>

            <p className="mt-2 text-xs text-slate-500">
              Average weekly completion
            </p>
          </div>
        </div>

        {/* Main charts */}
        <div className="mb-6 grid gap-6 lg:grid-cols-2">

          {/* Weekly productivity */}
          <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-6">
              <h2 className="text-lg font-bold text-slate-900">
                Weekly Productivity
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Compare completed tasks with planned tasks.
              </p>
            </div>

            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={weeklyProductivity}
                  barGap={8}
                  margin={{ top: 10, right: 5, left: -20, bottom: 0 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#E2E8F0"
                  />

                  <XAxis
                    dataKey="day"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#64748B", fontSize: 12 }}
                  />

                  <YAxis
                    allowDecimals={false}
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#64748B", fontSize: 12 }}
                  />

                  <Tooltip content={<CustomTooltip />} />

                  <Legend
                    iconType="circle"
                    wrapperStyle={{ fontSize: "12px" }}
                  />

                  <Bar
                    dataKey="completed"
                    name="Completed"
                    fill="#9333EA"
                    radius={[5, 5, 0, 0]}
                  />

                  <Bar
                    dataKey="planned"
                    name="Planned"
                    fill="#DDD6FE"
                    radius={[5, 5, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </section>

          {/* Task distribution */}
          <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-6">
              <h2 className="text-lg font-bold text-slate-900">
                Task Distribution
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Current status of your tasks.
              </p>
            </div>

            <div className="relative h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={taskDistribution}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={65}
                    outerRadius={95}
                    paddingAngle={4}
                  >
                    {taskDistribution.map((entry, index) => (
                      <Cell
                        key={entry.name}
                        fill={taskColors[index]}
                      />
                    ))}
                  </Pie>

                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>

              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold text-slate-900">
                  {totalTasks}
                </span>
                <span className="text-xs text-slate-500">
                  Total Tasks
                </span>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap justify-center gap-5">
              {taskDistribution.map((item, index) => (
                <div
                  key={item.name}
                  className="flex items-center gap-2 text-sm text-slate-600"
                >
                  <span
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: taskColors[index] }}
                  />
                  {item.name}: {item.value}
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Secondary charts */}
        <div className="mb-6 grid gap-6 lg:grid-cols-2">

          {/* Time distribution */}
          <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-6">
              <h2 className="text-lg font-bold text-slate-900">
                Time Distribution
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Understand where your tracked hours go.
              </p>
            </div>

            <div className="flex flex-col items-center gap-5 sm:flex-row">
              <div className="h-56 w-full sm:w-1/2">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={timeDistribution}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={55}
                      outerRadius={85}
                      paddingAngle={3}
                    >
                      {timeDistribution.map((entry, index) => (
                        <Cell
                          key={entry.name}
                          fill={timeColors[index]}
                        />
                      ))}
                    </Pie>

                    <Tooltip content={<CustomTooltip />} />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="w-full space-y-4 sm:w-1/2">
                {timeDistribution.map((item, index) => (
                  <div key={item.name}>
                    <div className="mb-1 flex items-center justify-between text-sm">
                      <span className="flex items-center gap-2 text-slate-600">
                        <span
                          className="h-3 w-3 rounded-full"
                          style={{ backgroundColor: timeColors[index] }}
                        />
                        {item.name}
                      </span>

                      <span className="font-semibold text-slate-800">
                        {item.value}h
                      </span>
                    </div>

                    <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${(item.value / totalHours) * 100}%`,
                          backgroundColor: timeColors[index],
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Habit consistency */}
          <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-6">
              <h2 className="text-lg font-bold text-slate-900">
                Habit Consistency
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Daily habit completion percentage.
              </p>
            </div>

            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={habitData}
                  margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#E2E8F0"
                  />

                  <XAxis
                    dataKey="day"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#64748B", fontSize: 12 }}
                  />

                  <YAxis
                    domain={[0, 100]}
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#64748B", fontSize: 12 }}
                    tickFormatter={(value) => `${value}%`}
                  />

                  <Tooltip content={<CustomTooltip />} />

                  <Line
                    type="monotone"
                    dataKey="completion"
                    name="Habit completion"
                    stroke="#9333EA"
                    strokeWidth={3}
                    dot={{ r: 4, fill: "#9333EA" }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </section>
        </div>

        {/* Productivity insights */}
        <section className="rounded-2xl bg-gradient-to-r from-purple-700 to-indigo-600 p-6 text-white shadow-sm sm:p-8">
          <div className="mb-5 flex items-center gap-2">
            <Sparkles size={21} />
            <h2 className="text-xl font-bold">
              Productivity Insights
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-3">
            <div>
              <div className="mb-2 flex items-center gap-2 text-purple-200">
                <CheckCircle2 size={18} />
                <span className="text-sm font-medium">
                  Task progress
                </span>
              </div>
              <p className="text-sm leading-6 text-purple-100">
                You have completed {completedTasks} out of {totalTasks} tasks.
                Your completion rate is {completionRate}%.
              </p>
            </div>

            <div>
              <div className="mb-2 flex items-center gap-2 text-purple-200">
                <Clock3 size={18} />
                <span className="text-sm font-medium">
                  Time allocation
                </span>
              </div>
              <p className="text-sm leading-6 text-purple-100">
                You have tracked {totalHours} hours across your activities.
                Study accounts for the largest time category.
              </p>
            </div>

            <div>
              <div className="mb-2 flex items-center gap-2 text-purple-200">
                <Target size={18} />
                <span className="text-sm font-medium">
                  Habit consistency
                </span>
              </div>
              <p className="text-sm leading-6 text-purple-100">
                Your average habit completion is {averageHabitCompletion}%.
                Keep building consistent routines.
              </p>
            </div>
          </div>
        </section>

        {/* Prototype notice */}
        <div className="mt-6 flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4">
          <ArrowUpRight
            className="mt-0.5 shrink-0 text-blue-600"
            size={20}
          />
          <p className="text-sm leading-6 text-blue-800">
            <strong>Prototype notice:</strong> These charts currently use
            illustrative sample data. They are not connected to your actual
            Tasks, Planner or Habits records yet. We will integrate real
            database-driven analytics during backend development.
          </p>
        </div>
      </div>
    </main>
  );
}
