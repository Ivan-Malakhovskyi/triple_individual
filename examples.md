```js ✅
export const tasksReducer2 = createReducer(initialState, builder => {
  builder.addAsyncThunk(fetchTasks, {
    pending: (state, action) => {
      state.isLoading = true;
    },
    fulfilled: (state, action) => {
      state.isLoading = false;
      state.error = null;
      state.items = action.payload;
    },
    rejected: (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    },
  });
});
```

```js
    .addMatcher(
      isRejected(fetchCreateUser, fetchDeleteUser, fetchUsers),
      (state, action) => {
        state.isLoading = false;
        state.isError = action.payload;
      },
    )
    .addMatcher(
      isFulfilled(fetchCreateUser, fetchUsers, fetchDeleteUser),
      (state) => {
        state.isLoading = false;
        state.isError = null;
      },
    )
```

```js
export const isPendingAction = action => action.type.endsWith("/pending");
export const isFulfilledAction = action => action.type.endsWith("/fulfilled");
export const isRejectedAction = action => action.type.endsWith("/rejected");

export const addGenericMatcher = builder => {
  builder
    .addMatcher(isPendingAction, state => {
      state.isLoading = true;
      state.isError = null;
    })
    .addMatcher(isFulfilledAction, state => {
      state.isLoading = false;
      state.isError = null;
    })
    .addMatcher(isRejectedAction, (state, action) => {
      state.isLoading = false;
      state.isError = action.payload;
    });
};

addGenericMatcher(builder);
```
