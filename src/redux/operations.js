import { createAsyncThunk } from "@reduxjs/toolkit";
import * as tasksAPI from "@/services/tasksService";

export const fetchTasks = createAsyncThunk(
  "tasks/fetchTasks",
  async (_, thunkAPI) => {
    try {
      return await tasksAPI.getAllTasks();
    } catch (error) {
      return thunkAPI.rejectWithValue(error);
    }
  },
);
