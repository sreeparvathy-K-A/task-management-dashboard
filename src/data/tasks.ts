import { Task } from "@/types/task";

export const initialTasks: Task[] = [
  {
    id: "1",
    title: "Finalize landing page copy",
    description: "Review the homepage messaging and update the final text before launch.",
    status: "Todo",
    dueDate: "2026-04-20",
  },
  {
    id: "2",
    title: "Review dashboard feedback",
    description: "Go through the latest design feedback and update the task dashboard experience.",
    status: "In Progress",
    dueDate: "2026-04-18",
  },
  {
    id: "3",
    title: "Prepare sprint summary",
    description: "Summarize completed work items and share the weekly progress update with the team.",
    status: "Completed",
    dueDate: "2026-04-17",
  },
];
