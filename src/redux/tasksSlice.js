import { createReducer, createSlice } from "@reduxjs/toolkit";
// import { addTask, deleteTask, toggleCompleted } from "./actions";

const tasksInitState = [
  { id: 0, text: "Learn HTML and CSS", completed: true },
  { id: 1, text: "Get good at JavaScript", completed: true },
  { id: 2, text: "Master React", completed: false },
  { id: 3, text: "Discover Redux", completed: false },
  { id: 4, text: "Build amazing apps", completed: false },
];

// export const tasksReducer = (state = tasksInitState, action) => {
//   switch (action.type) {
//     case "tasks/addTask":
//       return [...state, action.payload];

//     case "tasks/deleteTask":
//       return state.filter(({ id }) => id !== action.payload);

//     case "tasks/toggleCompleted":
//       return state.map(task => {
//         if (task.id !== action.payload) {
//           return task;
//         }

//         return {
//           ...task,
//           completed: !task.completed,
//         };
//       });

//     default:
//       return state;
//   }
// };

// export const tasksReducer = createReducer(tasksInitState, builder => {
//   builder
//     .addCase(addTask, (state, action) => {
//       state.push(action.payload);
//     })
//     .addCase(deleteTask, (state, action) => {
//       const idx = state.findIndex(task => task.id === action.payload);

//       state.splice(idx, 1);
//     })
//     .addCase(toggleCompleted, (state, action) => {
//       for (const task of state) {
//         if (task.id === action.payload) {
//           task.completed = !task.completed;
//         }
//       }
//     });
// });

const tasksSlice = createSlice({
  name: "tasks",
  initialState: tasksInitState,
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
});

export const tasksReducer = tasksSlice.reducer;
export const { addTask, deleteTask, toggleCompleted } = tasksSlice.actions;
