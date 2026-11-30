import { devToolsEnhancer } from "@redux-devtools/extension";
import { combineReducers, createStore } from "redux";
import { tasksReducer } from "./tasksReducer";
import { filtersReducer } from "./filtersReducer";

const reduxDevtools = devToolsEnhancer();

const rootReducer1 = combineReducers({
  tasks: tasksReducer,
  filters: filtersReducer,
});

export const store = createStore(rootReducer1, reduxDevtools);

// const oldCompositeReducers = (state = {}, action) => {
//   return {
//     tasks: tasksReducer(state.tasks, action),
//     filters: filtersReducer(state.filters, action),
//   };
// };

// const rootReducer = (state = initialState, action) => {
//   switch (action.type) {
//     case "tasks/addTask":
//       return {
//         ...state,
//         tasks: [...state.tasks, action.payload],
//       };

//     case "tasks/deleteTask":
//       return {
//         ...state,
//         tasks: state.tasks.filter(({ id }) => id !== action.payload),
//       };

//     case "tasks/toggleCompleted":
//       return {
//         ...state,
//         tasks: state.tasks.map(task => {
//           if (task.id !== action.payload) {
//             return task;
//           }

//           return {
//             ...task,
//             completed: !task.completed,
//           };
//         }),
//       };

//     case "filters/setStatusFilter":
//       return {
//         ...state,
//         filters: {
//           ...state.filters,
//           status: action.payload,
//         },
//       };

//     default:
//       return state;
//   }
// };
