import { configureStore } from "@reduxjs/toolkit";
import { filtersReducer } from "./filtersSlice";
import { tasksReducer } from "./tasksSlice";

const thunkMd = store => next => action => {
  // console.log("🚀 ~ thunkMd ~ action:", action);
  // next(action);
};

const md2 = store => next => action => {
  // console.log("Md2");
  // next(action);
};

export const store = configureStore({
  reducer: {
    tasks: tasksReducer,
    filters: filtersReducer,
  },
  // middleware: applyDefaultMiddleware => [
  //   ...applyDefaultMiddleware(),
  //   md2,
  //   thunkMd,
  // ],
});

export const persistedStore = persistStore(store);
