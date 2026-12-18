import { createAsyncThunk } from "@reduxjs/toolkit";
import * as tasksAPI from "@/services/tasksService";

// export const fetchTasks = () => async dispatch => {
//   dispatch(fetchPendingTasks());
//   try {
//     const resp = await tasksAPI.getAllTasks();
//     console.log("🚀 ~ fetchTasks ~ resp:", resp);
//     dispatch(fetchFulfilledTasks(resp));
//   } catch (error) {
//     dispatch(fetchRejectedTasks(error));
//   }
// };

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
