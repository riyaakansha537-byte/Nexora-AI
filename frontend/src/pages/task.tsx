
import { useMemo, useState } from "react";
import {
  Plus,
  Search,
  CheckCircle2,
  Circle,
  Trash2,
  Pencil,
  ListTodo,
  Clock3,
  Check,
  X,
} from "lucide-react";

type Priority = "High" | "Medium" | "Low";
type Filter = "All" | "Pending" | "Completed";

interface Task {
  id: number;
  title: string;
  description: string;
  priority: Priority;
  dueDate: string;
  completed: boolean;
}

const initialTasks: Task[] = [
  {
    id: 1,
    title: "Complete DSA practice",
    description: "Solve 3 medium-level LeetCode problems.",
    priority: "High",
    dueDate: "2026-12-30",
    completed: false,
  },
  {
    id: 2,
    title: "Work on Nexora AI",
    description: "Improve the task management interface.",
    priority: "High",
    dueDate: "2026-12-30",
    completed: false,
  },
  {
    id: 3,
    title: "Study Machine Learning",
    description: "Revise supervised learning algorithms.",
    priority: "Medium",
    dueDate: "2026-12-31",
    completed: true,
  },
  {
    id: 4,
    title: "Read project documentation",
    description: "Review the project architecture.",
    priority: "Low",
    dueDate: "2027-01-02",
    completed: false,
  },
];

const priorityStyles: Record<Priority, string> = {
  High: "bg-red-50 text-red-600",
  Medium: "bg-amber-50 text-amber-600",
  Low: "bg-green-50 text-green-600",
};

export default function Tasks() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [filter, setFilter] = useState<Filter>("All");
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<Priority>("Medium");
  const [dueDate, setDueDate] = useState("");

  const completed = tasks.filter((task) => task.completed).length;
  const pending = tasks.length - completed;

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesFilter =
        filter === "All" ||
        (filter === "Pending" && !task.completed) ||
        (filter === "Completed" && task.completed);

      const matchesSearch =
        task.title.toLowerCase().includes(search.toLowerCase());

      return matchesFilter && matchesSearch;
    });
  }, [tasks, filter, search]);

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setPriority("Medium");
    setDueDate("");
    setEditingId(null);
    setShowForm(false);
  };

  const saveTask = () => {
    if (!title.trim()) return;

    if (editingId !== null) {
      setTasks((current) =>
        current.map((task) =>
          task.id === editingId
            ? { ...task, title, description, priority, dueDate }
            : task
        )
      );
    } else {
      const newTask: Task = {
        id: Date.now(),
        title: title.trim(),
        description: description.trim(),
        priority,
        dueDate,
        completed: false,
      };

      setTasks((current) => [newTask, ...current]);
    }

    resetForm();
  };

  const editTask = (task: Task) => {
    setEditingId(task.id);
    setTitle(task.title);
    setDescription(task.description);
    setPriority(task.priority);
    setDueDate(task.dueDate);
    setShowForm(true);
  };

  const toggleTask = (id: number) => {
    setTasks((current) =>
      current.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  const deleteTask = (id: number) => {
    setTasks((current) => current.filter((task) => task.id !== id));
  };

  return (
    <main className="min-h-screen bg-[#f8f7fc] px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl space-y-8">

        {/* Header */}
        <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold text-purple-600">
              STAY ORGANIZED
            </p>
            <h1 className="mt-2 text-3xl font-bold text-gray-900">
              My Tasks
            </h1>
            <p className="mt-2 text-gray-500">
              Organize your priorities and make meaningful progress.
            </p>
          </div>

          <button
            onClick={() => {
              resetForm();
              setShowForm(true);
            }}
            className="flex items-center justify-center gap-2 rounded-xl bg-purple-600 px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-purple-700"
          >
            <Plus size={19} />
            Add New Task
          </button>
        </section>

        {/* Statistics */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <StatCard
            title="Total Tasks"
            value={tasks.length}
            icon={<ListTodo size={22} />}
            color="bg-purple-100 text-purple-600"
          />
          <StatCard
            title="Pending Tasks"
            value={pending}
            icon={<Clock3 size={22} />}
            color="bg-orange-100 text-orange-600"
          />
          <StatCard
            title="Completed Tasks"
            value={completed}
            icon={<CheckCircle2 size={22} />}
            color="bg-green-100 text-green-600"
          />
        </section>

        {/* Task list */}
        <section className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7">

          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div>
              <h2 className="text-xl font-bold text-gray-900">
                Your Task List
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Manage everything you need to get done.
              </p>
            </div>

            <div className="relative w-full lg:max-w-xs">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search tasks..."
                className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-purple-400 focus:ring-2 focus:ring-purple-100"
              />
            </div>
          </div>

          {/* Filters */}
          <div className="mt-6 flex flex-wrap gap-2">
            {(["All", "Pending", "Completed"] as Filter[]).map((item) => (
              <button
                key={item}
                onClick={() => setFilter(item)}
                className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
                  filter === item
                    ? "bg-purple-600 text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-purple-50 hover:text-purple-600"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          {/* Task items */}
          <div className="mt-6 space-y-3">
            {filteredTasks.length === 0 ? (
              <div className="rounded-2xl bg-gray-50 py-12 text-center">
                <ListTodo className="mx-auto text-gray-300" size={36} />
                <p className="mt-3 font-semibold text-gray-700">
                  No tasks found
                </p>
                <p className="mt-1 text-sm text-gray-400">
                  Try another filter or create a new task.
                </p>
              </div>
            ) : (
              filteredTasks.map((task) => (
                <div
                  key={task.id}
                  className="flex flex-col gap-4 rounded-2xl border border-gray-100 p-4 transition hover:border-purple-200 hover:bg-purple-50/20 sm:flex-row sm:items-center"
                >
                  <button
                    onClick={() => toggleTask(task.id)}
                    aria-label="Toggle task completion"
                    className="self-start text-purple-600 sm:self-center"
                  >
                    {task.completed ? (
                      <CheckCircle2 size={24} />
                    ) : (
                      <Circle size={24} className="text-gray-300" />
                    )}
                  </button>

                  <div className="min-w-0 flex-1">
                    <h3
                      className={`font-semibold ${
                        task.completed
                          ? "text-gray-400 line-through"
                          : "text-gray-800"
                      }`}
                    >
                      {task.title}
                    </h3>
                    <p className="mt-1 text-sm text-gray-500">
                      {task.description || "No description added"}
                    </p>
                    <p className="mt-2 text-xs text-gray-400">
                      Due: {task.dueDate || "Not specified"}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <span
                      className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${priorityStyles[task.priority]}`}
                    >
                      {task.priority}
                    </span>

                    <button
                      onClick={() => editTask(task)}
                      aria-label="Edit task"
                      className="rounded-lg p-2 text-gray-400 hover:bg-purple-50 hover:text-purple-600"
                    >
                      <Pencil size={17} />
                    </button>

                    <button
                      onClick={() => deleteTask(task.id)}
                      aria-label="Delete task"
                      className="rounded-lg p-2 text-gray-400 hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          <p className="mt-5 text-xs text-gray-400">
            Demo mode: tasks reset when the page reloads.
          </p>
        </section>

        {/* Add/Edit modal */}
        {showForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
            <div className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900">
                  {editingId !== null ? "Edit Task" : "Create New Task"}
                </h2>
                <button
                  onClick={resetForm}
                  className="rounded-lg p-2 text-gray-400 hover:bg-gray-100"
                >
                  <X size={21} />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Task title *
                  </label>
                  <input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="What do you need to accomplish?"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-100"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Description
                  </label>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={3}
                    placeholder="Add some details..."
                    className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-100"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Priority
                  </label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value as Priority)}
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-purple-400"
                  >
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Due date
                  </label>
                  <input
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-purple-400"
                  />
                </div>
              </div>

              <div className="mt-7 flex gap-3">
                <button
                  onClick={resetForm}
                  className="flex-1 rounded-xl border border-gray-200 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={saveTask}
                  disabled={!title.trim()}
                  className="flex-1 rounded-xl bg-purple-600 py-3 text-sm font-semibold text-white hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <span className="inline-flex items-center justify-center gap-2">
                    <Check size={17} />
                    {editingId !== null ? "Save Changes" : "Create Task"}
                  </span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

interface StatCardProps {
  title: string;
  value: number;
  icon: React.ReactNode;
  color: string;
}

function StatCard({ title, value, icon, color }: StatCardProps) {
  return (
    <div className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500">{title}</p>
          <h3 className="mt-2 text-3xl font-bold text-gray-900">{value}</h3>
        </div>
        <div className={`rounded-2xl p-3 ${color}`}>{icon}</div>
      </div>
    </div>
  );
}
