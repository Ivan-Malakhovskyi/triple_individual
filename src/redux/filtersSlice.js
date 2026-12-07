import { createSlice } from "@reduxjs/toolkit";
import { statusFilters } from "@/constants/statusFilter";
// import { setStatusFilter } from "./actions";

const filtersInitState = {
  status: statusFilters.all,
};

// export const filtersReducer = createReducer(filtersInitState, builder => {
//   builder.addCase(setStatusFilter, (state, action) => {
//     state.status = action.payload;
//   });
// });

const filtersSlice = createSlice({
  name: "filters",
  initialState: filtersInitState,
  reducers: {
    setStatusFilter: (state, action) => {
      state.status = action.payload;
    },
  },
});

export const filtersReducer = filtersSlice.reducer;
export const { setStatusFilter } = filtersSlice.actions;
