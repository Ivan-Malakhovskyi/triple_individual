import { createAction, createReducer, createSlice } from "@reduxjs/toolkit";
import * as tasksAPI from "@/services/tasksService";
import { fetchTasks } from "./operations";

// // Pending
// const fetchPendingTasks = createAction("tasks/fetchPendingTasks");

// // Fulfilled
// const fetchFulfilledTasks = createAction("tasks/fetchFulfilledTasks");

// // Rejected
// const fetchRejectedTasks = createAction("tasks/fetchRejectedTasks");

// export const tasksReducer = createReducer(initialState, builder => {
//   builder
//     .addAsyncThunk(fetchPendingTasks, (state, action) => {
//       state.isLoading = true;
//     })
//     .addAsyncThunk(fetchFulfilledTasks, (state, action) => {
//       console.log("🚀 ~ action:", action.payload);
//       state.isLoading = false;
//       state.error = null;
//       state.items = action.payload;
//     })
//     .addAsyncThunk(fetchRejectedTasks, (state, action) => {
//       state.isLoading = false;
//       state.error = action.payload;
//     });
// });

// const tasksInitState = [
//   { id: 0, text: "Learn HTML and CSS", completed: true },
//   { id: 1, text: "Get good at JavaScript", completed: true },
//   { id: 2, text: "Master React", completed: false },
//   { id: 3, text: "Discover Redux", completed: false },
//   { id: 4, text: "Build amazing apps", completed: false },
// ];

const initialState = {
  items: [],
  isLoading: false,
  error: null,
};

const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    // fetchPendingTasks: state => {
    //   state.isLoading = true;
    // },
    // fetchFulfilledTasks: (state, action) => {
    //   state.isLoading = false;
    //   state.items = action.payload;
    // },
    // fetchRejectedTasks: (state, action) => {
    //   state.isLoading = false;
    //   state.error = action.payload;
    // },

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
      }),
});

const config = { key: "tasks", storage };

export const tasksReducer = tasksSlice.reducer;
export const {
  addTask,
  deleteTask,
  toggleCompleted,
  fetchRejectedTasks,
  fetchFulfilledTasks,
  fetchPendingTasks,
} = tasksSlice.actions;

// const action1 = createAction("action1");
// console.log("🚀 ~ action1:", action1(5));

// const addTodo = data => {
//   return dispatch => {
//     console.log(dispatch);
//   };
// };

// console.log(addTodo(10));

//! Ти  функція ?
//! 1 - ні => пропускаю тебе
//! 2 - так => не пропускаю і викликаю ()

// const thunkMd = store => next => action => {
//   if (typeof action === "function") {
//     store.dispatch(action);
//     return;
//   }

//   next(action);
// };
