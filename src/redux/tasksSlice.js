import { createSlice } from "@reduxjs/toolkit";
import { fetchTasks } from "./operations";

const initialState = {
  items: [],
  isLoading: false,
  error: null,
};

const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    addTask: {
      reducer: (state, action) => {
        state.push(action.payload);
      },
      prepare: text => {
        return {
          payload: {
            id: crypto.randomUUID(),
            text,
            completed: false,
          },
        };
      },
    },
    deleteTask: (state, action) => {
      const idx = state.findIndex(task => task.id === action.payload);

      state.splice(idx, 1);
    },
    toggleCompleted: (state, action) => {
      for (const task of state) {
        if (task.id === action.payload) {
          task.completed = !task.completed;
        }
      }
    },
  },
  extraReducers: builder =>
    builder
      .addCase(fetchTasks.pending, state => {
        state.isLoading = true;
      })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.isLoading = false;
        state.error = null;
        state.items = action.payload;
      })
      .addCase(fetchTasks.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      .addMatcher(
        action => {
          console.log("🚀 ~ FIRST CB:", action.type.endsWith("fulfilled"));
          return action.type.endsWith("fulfilled");
        },
        (state, action) => {
          console.log("🚀 ~ SECOND CB:", action);
        },
      ),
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
