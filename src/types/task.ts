export type TaskStatus = "Todo" | "In Progress" | "Completed";

export type Task = {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  dueDate: string;
};
