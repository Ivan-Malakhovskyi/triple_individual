// import { devToolsEnhancer } from "@redux-devtools/extension";
// import { combineReducers, createStore } from "redux";
import { configureStore } from "@reduxjs/toolkit";
import { tasksReducer } from "./tasksSlice";
import { filtersReducer } from "./filtersSlice";

// const reduxDevtools = devToolsEnhancer();

// const rootReducer1 = combineReducers({
//   tasks: tasksReducer,
//   filters: filtersReducer,
// });

// export const store = createStore(rootReducer1, reduxDevtools);

export const store = configureStore({
  reducer: {
    tasks: tasksReducer,
    filters: filtersReducer,
  },
});
