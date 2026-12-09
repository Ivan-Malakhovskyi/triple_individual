import { devToolsEnhancer } from "@redux-devtools/extension";
import { combineReducers, createStore } from "redux";
import { filtersReducer } from "./filtersReducer";
import { counterReducer } from "./counterReducer";
import { localeReducer } from "./localeReducer";
import { accountReducer } from "./accountReducer";

const reduxDevtools = devToolsEnhancer();

const rootReducer1 = combineReducers({
  counter: counterReducer,
  locale: localeReducer,
  filters: filtersReducer,
  account: accountReducer,
});

export const store = createStore(rootReducer1, reduxDevtools);
