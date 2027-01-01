import { createSelector } from "@reduxjs/toolkit";
import { selectAllUsers } from "./usersSlice";

export const selectIsLoading = state => state.users.isLoading;
export const selectIsError = state => state.users.isError;
// export const selectUsers = state => state.users.items;
export const selectFilters = state => state.filters;

export const selectVisibleUsers = createSelector(
  [selectAllUsers, selectFilters],
  (users, filters) => {
    return {
      users: users.filter(user =>
        user.name.toLowerCase().includes(filters.toLowerCase()),
      ),
      filters,
    };
  },
);
