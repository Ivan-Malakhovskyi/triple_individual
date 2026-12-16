import { statusFilters } from "@/constants/statusFilter";

export const btnList = [
  {
    id: crypto.randomUUID(),
    status: statusFilters.all,
    text: "All",
  },
  {
    id: crypto.randomUUID(),
    status: statusFilters.active,
    text: "Active",
  },
  {
    id: crypto.randomUUID(),
    status: statusFilters.completed,
    text: "Completed",
  },
];
