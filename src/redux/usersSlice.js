import { createSlice } from "@reduxjs/toolkit";
import { persistReducer } from "redux-persist";
import storage from "redux-persist/es/storage";

import {
  fetchCreateUser,
  fetchDeleteUser,
  fetchToggleStatus,
  fetchUsers,
} from "./operations";

import { addGenericMatcher } from "./genericMatcher";

//! !id => selectId =(state) => state.bookID

const initialState = {
  items: [],
  isLoading: false,
  isError: null,
};

const usersSlice = createSlice({
  name: "users",
  initialState,
  extraReducers: builder => {
    builder
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.items = action.payload;
      })
      .addCase(fetchCreateUser.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(fetchDeleteUser.fulfilled, (state, action) => {
        state.items = state.items.filter(({ id }) => id !== action.payload.id);
      })
      .addCase(fetchToggleStatus.fulfilled, (state, action) => {
        state.items = state.items.map(item => {
          if (item.id === action.payload.id) {
            item.status = action.payload.status;
          }

          return item;
        });
      });
    addGenericMatcher(builder);
  },
});

const config = {
  key: "users",
  storage,
  whitelist: ["entities", "ids"],
};

export const persistedUsersReducer = persistReducer(config, usersSlice.reducer);
