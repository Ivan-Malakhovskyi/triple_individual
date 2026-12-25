import { createSelector } from "@reduxjs/toolkit";
import { statusFilters } from "@/constants/statusFilter";

export const selectTasks = state => state.tasks.items;
export const selectStatusFilter = state => state.filters.status;
export const selectIsLoading = state => state.tasks.isLoading;
export const selectIsError = state => state.tasks.error;

export const selectVisibleTasks = createSelector(
  [selectTasks, selectStatusFilter],
  (tasks, filters) => {
    console.log("🚀 ~ selectVisibleTasks:", Date.now());
    switch (filters) {
      case statusFilters.active:
        return tasks.filter(item => !item.completed);

      case statusFilters.completed:
        return tasks.filter(item => item.completed);

      default:
        return tasks;
    }
  },
);

export const selectTaskCount = createSelector([selectTasks], tasks => {
  console.log("🚀 ~ selectTaskCount ~ selectTaskCount:", Date.now());

  return tasks.reduce(
    (acc, currentItem) => {
      if (currentItem.completed) {
        acc.completed += 1;
      } else {
        acc.active += 1;
      }

      return acc;
    },
    {
      active: 0,
      completed: 0,
    },
  );
});
