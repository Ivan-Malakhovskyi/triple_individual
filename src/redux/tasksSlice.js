import { createSlice } from "@reduxjs/toolkit";
import {
  fetchCreateTask,
  fetchDeleteTask,
  fetchTasks,
  fetchToggleTask,
} from "./operations";
import { addGenericMatcher } from "./genericMatcher";

const initialState = {
  items: [],
  isLoading: false,
  error: null,
};

const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  extraReducers: builder => {
    builder
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.items = action.payload;
      })
      .addCase(fetchCreateTask.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(fetchDeleteTask.fulfilled, (state, action) => {
        state.items = state.items.filter(task => task.id !== action.payload.id);
      })
      .addCase(fetchToggleTask.fulfilled, (state, action) => {
        state.items.map(task => {
          if (task.id === action.payload.id) {
            task.completed = action.payload.completed;
          }

          return task;
        });
      });

    addGenericMatcher(builder);
  },
});

export const tasksReducer = tasksSlice.reducer;
export const {
  addTask,
  deleteTask,
  toggleCompleted,
  fetchRejectedTasks,
  fetchFulfilledTasks,
  fetchPendingTasks,
} = tasksSlice.actions;
