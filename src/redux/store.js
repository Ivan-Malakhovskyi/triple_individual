import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { tasksReducer } from "./tasksSlice";
import { filtersReducer } from "./filtersSlice";
import {
  persistStore,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
  persistReducer,
} from "redux-persist";
import storage from "redux-persist/es/storage";

// const md1 = store => next => action => {
//   console.log(action);
//   next(action);
// };

// const md2 = function (params) {
//   return function (params) {
//     return function (params) {
//       console.log("s");
//     };
//   };
// };
//! carrying
// md1()()()

const config = { key: "root", storage, whitelist: ["tasks"] };

const persistedReducer = combineReducers({
  tasks: tasksReducer,
  filters: filtersReducer,
});

export const store = configureStore({
  reducer: persistReducer(config, persistedReducer),
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoreActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistedStore = persistStore(store);
