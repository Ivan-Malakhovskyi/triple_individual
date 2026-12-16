1. First way

```js
import { createAction } from "@reduxjs/toolkit";

// Pending
export const fetchTasksPending = createAction("tasks/fetchTasksPending");

// Fulfilled
export const fetchTasksFulfilled = createAction("tasks/fetchTasksFulfilled");

// Rejected
export const fetchTasksRejected = createAction("tasks/fetchTasksRejected");

import { createReducer } from "@reduxjs/toolkit";
import {
  fetchTasksFulfilled,
  fetchTasksPending,
  fetchTasksRejected,
} from "./actions";

const initialState = {
  items: [],
  isLoading: false,
  error: null,
};

export const tasksReducer = createReducer(initialState, builder => {
  builder
    .addCase(fetchTasksPending, state => {
      state.isLoading = true;
    })
    .addCase(fetchTasksFulfilled, (state, action) => {
      state.isLoading = false;
      state.error = null;
      state.items = action.payload;
    })
    .addCase(fetchTasksRejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    });
});
```

2. Second way

```js
import { createSlice } from "@reduxjs/toolkit";

const tasksSlice = createSlice({
  name: "tasks",
  initialState: {
    tasks: [],
    isLoading: false,
    error: null,
  },
  reducers: {
    fetchingTaskInProgress: async state => {
      state.isLoading = true;
    },
    fetchingTaskInSuccess: async (state, action) => {
      state.isLoading = false;
      state.error = null;
      state.tasks.push(action.payload);
    },
    fetchingTaskInError: async (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    },
  },
});

export const tasksReducer = tasksSlice.reducer;

export const {
  fetchingTaskInError,
  fetchingTaskInProgress,
  fetchingTaskInSuccess,
} = tasksSlice.actions;

export const fetchTasks = () => async dispatch => {
  dispatch(fetchingTaskInProgress());
  try {
    const tasks = await tasksAPI.getAllTasks();
    dispatch(fetchTasksFulfilled(tasks));
  } catch (error) {
    dispatch(fetchingTaskInError(error));
  }
};
```

3. Third way createAsyncThunk tasksOperations.js

```js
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
  async (id, { rejectWithValue }) => {
    try {
      await tasksAPI.deleteTaskById(id);
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);

export const fetchToggleCompleted = createAsyncThunk(
  "tasks/fetchToggleCompleted",
  async (task, { rejectWithValue }) => {
    try {
      return await tasksAPI.toggleCompleted(task);
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);

import { createSlice } from "@reduxjs/toolkit";
import { fetchTasks } from "./operations";

const tasksSlice = createSlice({
  name: "tasks",
  initialState: {
    items: [],
    isLoading: false,
    error: null,
  },
  extraReducers: builder => {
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
      .addCase(fetchCreateTask.pending, state => {
        state.isLoading = true;
      })
      .addCase(fetchCreateTask.fulfilled, (state, action) => {
        state.isLoading = false;
        state.error = null;
        state.items.push(action.payload);
      })
      .addCase(fetchCreateTask.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      .addCase(fetchDeleteTask.pending, state => {
        state.isLoading = true;
      })
      .addCase(fetchDeleteTask.fulfilled, (state, action) => {
        // const idx = state.findIndex(task => task.id === action.payload);
        // state.splice(idx, 1);

        state.isLoading = false;
        state.items = state.items.filter(item => item.id !== action.payload.id);
        state.error = null;
      })
      .addCase(fetchDeleteTask.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      .addCase(fetchToggleCompleted.pending, state => {
        state.isLoading = true;
      })
      .addCase(fetchToggleCompleted.fulfilled, (state, action) => {
        state.isLoading = false;
        state.error = null;
        state.items = state.items.map(task => {
          if (task.id !== action.payload.id) {
            return task;
          }
          return { ...task, completed: !task.completed };
        });
      })
      .addCase(fetchToggleCompleted.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});

export const tasksReducer = tasksSlice.reducer;
```
