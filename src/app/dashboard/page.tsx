"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { CalendarDays, PencilLine, Plus, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { TaskFilters } from "@/components/tasks/task-filters";
import { TaskFormDialog } from "@/components/tasks/task-form-dialog";
import { initialTasks } from "@/data/tasks";
import { Task } from "@/types/task";

const TASKS_STORAGE_KEY = "task-manager.tasks";

export default function DashboardPage() {
  const router = useRouter();
  const [userName, setUserName] = useState("");
  const [tasks, setTasks] = useState<Task[]>([]);
  const [hasHydrated, setHasHydrated] = useState(false);
  const [isTaskDialogOpen, setIsTaskDialogOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<Task["status"] | "All">("All");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");

    if (isLoggedIn !== "true") {
      router.push("/login");
      return;
    }

    const storedName = localStorage.getItem("userName") || "User";
    const storedTasks = localStorage.getItem(TASKS_STORAGE_KEY);

    // This effect hydrates client-only data from localStorage after mount.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setUserName(storedName);
    setTasks(storedTasks ? (JSON.parse(storedTasks) as Task[]) : initialTasks);
    setHasHydrated(true);
  }, [router]);

  useEffect(() => {
    if (!hasHydrated) {
      return;
    }

    localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(tasks));
  }, [hasHydrated, tasks]);

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userName");
    router.push("/login");
  };

  const totalTasks = tasks.length;
  const todoTasks = tasks.filter((task) => task.status === "Todo").length;
  const inProgressTasks = tasks.filter((task) => task.status === "In Progress").length;
  const completedTasks = tasks.filter((task) => task.status === "Completed").length;

  const getStatusStyles = (status: Task["status"]) => {
    if (status === "Todo") {
      return "border-amber-200 bg-amber-100 text-amber-700";
    }

    if (status === "In Progress") {
      return "border-blue-200 bg-blue-100 text-blue-700";
    }

    return "border-emerald-200 bg-emerald-100 text-emerald-700";
  };

  const formatDueDate = (date: string) =>
    new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }).format(new Date(date));

  const filteredTasks = [...tasks]
    .filter((task) => task.title.toLowerCase().includes(searchTerm.trim().toLowerCase()))
    .filter((task) => (statusFilter === "All" ? true : task.status === statusFilter))
    .sort((firstTask, secondTask) => {
      const firstDate = new Date(firstTask.dueDate).getTime();
      const secondDate = new Date(secondTask.dueDate).getTime();

      return sortOrder === "asc" ? firstDate - secondDate : secondDate - firstDate;
    });

  const handleCreateTask = (values: Omit<Task, "id">) => {
    const nextTask: Task = {
      id: crypto.randomUUID(),
      ...values,
    };

    setTasks((currentTasks) => [nextTask, ...currentTasks]);
  };

  const handleUpdateTask = (values: Omit<Task, "id">) => {
    if (!editingTask) {
      return;
    }

    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === editingTask.id ? { ...task, ...values } : task
      )
    );
    setEditingTask(null);
  };

  const handleDeleteTask = (taskId: string) => {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== taskId));
  };

  const handleStatusChange = (taskId: string, nextStatus: Task["status"]) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId ? { ...task, status: nextStatus } : task
      )
    );
  };

  const openEditDialog = (task: Task) => {
    setEditingTask(task);
    setIsTaskDialogOpen(true);
  };

  const openCreateDialog = () => {
    setEditingTask(null);
    setIsTaskDialogOpen(true);
  };

  const resetFilters = () => {
    setSearchTerm("");
    setStatusFilter("All");
    setSortOrder("asc");
  };

  return (
    <main className="min-h-screen bg-[linear-gradient(135deg,#f8f5ed_0%,#eef6fb_45%,#f7fbf8_100%)] p-4 dark:bg-[linear-gradient(145deg,#020617_0%,#0b1120_42%,#111827_100%)] sm:p-6">
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-lg shadow-slate-300/25 backdrop-blur dark:border-slate-800 dark:bg-slate-950/80 dark:shadow-black/35">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-medium tracking-[0.2em] text-slate-500 uppercase dark:text-slate-400">
                Simple Task Management Dashboard
              </p>
              <h1 className="mt-2 text-3xl leading-tight font-semibold text-slate-900 dark:text-slate-50 sm:text-4xl">
                Welcome, {userName}
              </h1>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                Create, update, filter, and track your tasks in one responsive workspace.
              </p>
            </div>

            <div className="flex gap-2">
              <Button className="bg-sky-700 text-white hover:bg-sky-600" onClick={openCreateDialog}>
                <Plus className="size-4" />
                Add Task
              </Button>
              <Button variant="outline" onClick={handleLogout}>
                Logout
              </Button>
            </div>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-[1.6rem] border border-white/70 bg-white/85 p-5 shadow-sm dark:border-slate-800 dark:bg-slate-950/80">
            <p className="text-sm text-slate-500 dark:text-slate-400">Total Tasks</p>
            <h2 className="mt-2 text-3xl font-bold text-slate-900 dark:text-slate-50">{totalTasks}</h2>
          </div>

          <div className="rounded-[1.6rem] border border-amber-200/70 bg-amber-50/90 p-5 shadow-sm dark:border-amber-500/25 dark:bg-amber-500/10">
            <p className="text-sm text-amber-700">Todo</p>
            <h2 className="mt-2 text-3xl font-bold text-amber-900">{todoTasks}</h2>
          </div>

          <div className="rounded-[1.6rem] border border-sky-200/70 bg-sky-50/90 p-5 shadow-sm dark:border-sky-500/25 dark:bg-sky-500/10">
            <p className="text-sm text-blue-700 dark:text-sky-300">In Progress</p>
            <h2 className="mt-2 text-3xl font-bold text-blue-900 dark:text-sky-100">{inProgressTasks}</h2>
          </div>

          <div className="rounded-[1.6rem] border border-emerald-200/70 bg-emerald-50/90 p-5 shadow-sm dark:border-emerald-500/25 dark:bg-emerald-500/10">
            <p className="text-sm text-emerald-700 dark:text-emerald-300">Completed</p>
            <h2 className="mt-2 text-3xl font-bold text-emerald-900 dark:text-emerald-100">{completedTasks}</h2>
          </div>
        </div>

        <TaskFilters
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          statusFilter={statusFilter}
          onStatusFilterChange={setStatusFilter}
          sortOrder={sortOrder}
          onSortOrderChange={setSortOrder}
          onReset={resetFilters}
        />

        <div className="space-y-4">
          <div>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">Your Tasks</h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              View and manage your tasks and deadlines. Showing{" "}
              {filteredTasks.length} of {tasks.length} tasks.
            </p>
          </div>

          {filteredTasks.length === 0 ? (
            <div className="rounded-[1.8rem] border border-dashed border-slate-300 bg-white/70 p-10 text-center shadow-sm dark:border-slate-700 dark:bg-slate-950/70">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-50">No tasks match your filters</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                Try adjusting the search, status filter, or due date sort.
              </p>
              <Button className="mt-4" variant="outline" onClick={resetFilters}>
                Clear filters
              </Button>
            </div>
          ) : (
            <div className="grid gap-4">
              {filteredTasks.map((task) => (
                <Card
                  key={task.id}
                  className="rounded-[1.8rem] border-white/70 bg-white/85 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-950/80"
                >
                  <CardContent className="p-5">
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center gap-3">
                          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
                            {task.title}
                          </h3>
                          <Badge className={getStatusStyles(task.status)}>{task.status}</Badge>
                        </div>

                        <p className="max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-300">
                          {task.description}
                        </p>
                      </div>

                      <div className="flex flex-col gap-2 sm:flex-row lg:flex-col">
                        <Button size="sm" variant="outline" onClick={() => openEditDialog(task)}>
                          <PencilLine className="size-4" />
                          Edit
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => handleDeleteTask(task.id)}
                        >
                          <Trash2 className="size-4" />
                          Delete
                        </Button>
                      </div>
                    </div>

                    <div className="mt-4 grid gap-3 border-t border-slate-100 pt-4 dark:border-white/10 md:grid-cols-2">
                      <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-900">
                        <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                          Due date
                        </p>
                        <div className="mt-2 flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-200">
                          <CalendarDays className="size-4 text-slate-400 dark:text-slate-500" />
                          {formatDueDate(task.dueDate)}
                        </div>
                      </div>

                      <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-900">
                        <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                          Status
                        </p>
                        <Select
                          value={task.status}
                          onValueChange={(value) =>
                            handleStatusChange(task.id, value as Task["status"])
                          }
                        >
                          <SelectTrigger className="mt-2 w-full">
                            <SelectValue placeholder="Change status" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Todo">Todo</SelectItem>
                            <SelectItem value="In Progress">In Progress</SelectItem>
                            <SelectItem value="Completed">Completed</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>

      <TaskFormDialog
        open={isTaskDialogOpen}
        onOpenChange={(open) => {
          setIsTaskDialogOpen(open);
          if (!open) {
            setEditingTask(null);
          }
        }}
        task={editingTask}
        onSubmit={editingTask ? handleUpdateTask : handleCreateTask}
      />
    </main>
  );
}
