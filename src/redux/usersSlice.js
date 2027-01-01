import { createEntityAdapter, createSlice } from "@reduxjs/toolkit";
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

// const initialState = {
//   items: [],
//   isLoading: false,
//   isError: null,
// };

const usersAdapter = createEntityAdapter({
  // Assume IDs are stored in a field other than `book.id`
  // selectId: book => book.bookId,
  // Keep the "all IDs" array sorted based on book titles
  sortComparer: (a, b) => a.name.localeCompare(b.name),
});

const usersSlice = createSlice({
  name: "users",
  initialState: usersAdapter.getInitialState({
    isLoading: false,
    isError: null,
  }),
  extraReducers: builder => {
    builder
      .addCase(fetchUsers.fulfilled, (state, action) => {
        // state.items = action.payload;
        // state.byId = {};
        // state.allIds = [];
        // action.payload.forEach(user => {
        //   state.byId[user.id] = user;
        //   state.allIds.push(user.id);
        // });
        usersAdapter.setAll(state, action.payload);
      })
      .addCase(fetchCreateUser.fulfilled, (state, action) => {
        // state.items.push(action.payload);
        usersAdapter.addOne(state, action.payload);
      })
      .addCase(fetchDeleteUser.fulfilled, (state, action) => {
        // const usersId = action.payload.id;

        // delete state.byId[usersId];

        // state.allIds = state.allIds.filter(id => id !== usersId);

        // state.items = state.items.filter(({ id }) => id !== action.payload.id);

        usersAdapter.removeOne(state, action.payload.id);
      })
      .addCase(fetchToggleStatus.fulfilled, (state, action) => {
        // state.items = state.items.map(item => {
        //   if (item.id === action.payload.id) {
        //     item.status = action.payload.status;
        //   }

        //   return item;
        // });

        usersAdapter.upsertOne(state, action.payload);
      });
    addGenericMatcher(builder);
  },
});

// ! without createEntityAdapter
// export const selectAllIdsUsers = state =>
//   state.users.allIds.map(id => state.users.byId[id]);

//! width:
export const { selectAll: selectAllUsers } = usersAdapter.getSelectors(
  state => state.users,
);

const config = {
  key: "users",
  storage,
  whitelist: ["entities", "ids"],
};

export const persistedUsersReducer = persistReducer(config, usersSlice.reducer);
