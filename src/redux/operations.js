import { createAsyncThunk } from "@reduxjs/toolkit";
import * as tasksAPI from "@/services/tasksService";

export const fetchTasks = createAsyncThunk(
  "tasks/fetchTasks",
  async (_, { rejectWithValue }) => {
    try {
      return await tasksAPI.getAllTasks();
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);

export const fetchCreateTask = createAsyncThunk(
  "tasks/fetchCreateTask",
  async (task, { rejectWithValue }) => {
    try {
      return await tasksAPI.createTask(task);
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);

export const fetchDeleteTask = createAsyncThunk(
  "tasks/fetchDeleteTask",
  async (taskId, { rejectWithValue }) => {
    try {
      return await tasksAPI.deleteTaskById(taskId);
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);

export const fetchToggleTask = createAsyncThunk(
  "tasks/fetchToggleTask",
  async (task, { rejectWithValue }) => {
    try {
      return await tasksAPI.toggleCompleted(task);
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);
