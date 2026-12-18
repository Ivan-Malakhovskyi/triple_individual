import { createSlice } from "@reduxjs/toolkit";
import { statusFilters } from "@/constants/statusFilter";
import storage from "redux-persist/es/storage";
import { persistReducer } from "redux-persist";

const filtersInitState = {
  status: statusFilters.all,
};

const config = {
  key: "filters",
  storage,
  whitelist: ["status"],
};

const filtersSlice = createSlice({
  name: "filters",
  initialState: filtersInitState,
  reducers: {
    setStatusFilter: (state, action) => {
      state.status = action.payload;
    },
  },
});

export const { setStatusFilter } = filtersSlice.actions;
export const filtersReducer = filtersSlice.reducer;
export const persistedFiltersReducer = persistReducer(
  config,
  filtersSlice.reducer,
);
