2. Store.js

```jsx
export const store = configureStore({
  reducer: {
    tasks: tasksReducer,
    filters: filtersReducer,
  },
});
```

3. actions.js

```jsx
export const addTask = createAction("tasks/addTask", text => {
  return {
    payload: {
      text,
      id: crypto.randomUUID(),
      completed: false,
    },
  };
});


console.dir(deleteTask)
console.dir(deleteTask(10))

After change action check if works
```

4. reducers

```jsx
export const tasksReducer = createReducer(tasksInitState, builder => {
  builder
    .addCase(addTask, (state, action) => [...state, action.payload])
    .addCase(deleteTask, (state, action) => {
      state.filter(({ id }) => id !== action.payload);
    })
    .addCase(toggleCompleted, (state, action) =>
      state.map(task => {
        if (task.id !== action.payload) {
          return task;
        }

        return {
          ...task,
          completed: !task.completed,
        };
      }),
    );
});
```

### CreateReducer

```jsx
export const taskReducer1 = createReducer(tasksInitState, (builder) =>
  builder
    .addCase(addAction, (state, action) => {
      return state.push(action.payload);
    })
    .addCase(deleteAction, (state, action) => {
      const index = state.findIndex((task) => task.id === action.payload);
      state.splice(index, 1);
    })
    .addCase(toggleAction, (state, action) => {
      for (const task of state) {
        if (task.id === action.payload) {
          task.completed = !task.completed;
        }
      }
    }))

IMMER in createReducer;


export const filtersReducer = createReducer(filtersInitialState, {
 [setStatusFilter]: (state, action) => {
   // ✅ Immer замінить це на операцію оновлення
   state.status = action.payload;

 },
});

Один із підводних каменів бібліотеки Immer полягає в тому, що в коді одного редюсера можна лише або мутувати стан, або повернути оновлений, але не те й інше водночас:
```

5. createSlice

```jsx
import { createSlice, nanoid } from "@reduxjs/toolkit";

const tasksSlice = createSlice({
  name: "tasks",
  initialState: tasksInitialState,
  reducers: {
    addTask: {
      reducer(state, action) {
        state.push(action.payload);
      },
      prepare(text) {
        return {
          payload: {
            text,
            id: nanoid(),
            completed: false,
          },
        };
      },
    },
    // Код решти редюсерів
  },
});
```
