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
