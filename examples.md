1. accountReducer Vanilla

```jsx
export const accountReducer = (state = { balance: 0 }, action) => {
  switch (action.type) {
    case "account/deposit":
      return {
        ...state,
        balance: (state.balance += action.payload),
      };

    case "account/withdraw":
      return {
        ...state,
        balance: state.balance - action.payload,
      };

    default:
      return state;
  }
};

import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { deposit, withdraw } from "@/redux/accountReducer";
import Balance from "../Balance";

const Account = () => {
  const dispatch = useDispatch();
  const [value, setValue] = useState("");

  return (
    <section>
      <h1>Account</h1>

      <input
        type="number"
        name="balance"
        value={value}
        onChange={e => setValue(Number(e.target.value))}
      />

      <br />

      <Balance />

      <button type="button" onClick={() => dispatch(deposit(value))}>
        Deposit
      </button>
      <button type="button" onClick={() => dispatch(withdraw(value))}>
        Withdraw
      </button>
    </section>
  );
};
export default Account;
```

2. accountReducer CreateAction, CreateReducer

```js
export const accountReducer = createReducer({ balance: 0 }, builder => {
  builder
    .addCase(deposit, (state, action) => {
      state.balance += action.payload;
    })
    .addCase(withdraw, (state, action) => {
      state.balance -= action.payload;
    });
});
```

3. accountSlice CreateSlice

```jsx
const accountSlice = createSlice({
  name: "account",
  initialState: { balance: 0 },
  reducers: {
    deposit: (state, action) => {
      state.balance += action.payload;
    },
    withdraw: (state, action) => {
      state.balance -= action.payload;
    },
  },
});

export const accountReducer = accountSlice.reducer;
export const { deposit, withdraw } = accountSlice.actions;
```

1. Counter Vanilla

```jsx
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { decrement, increment } from "@/redux/counterReducer";

const Counter = () => {
  const count = useSelector(state => state.counter.count);
  const dispatch = useDispatch();

  return (
    <section>
      <h1>Counter</h1>
      <p>Count: {count}</p>
      <button type="button" onClick={() => dispatch(increment(1))}>
        Increment
      </button>
      <button type="button" onClick={() => dispatch(decrement(1))}>
        Decrement
      </button>
    </section>
  );
};

export default Counter;
```

```jsx
export const counterReducer = (state = { count: 0 }, action) => {
  switch (action.type) {
    case "counter/INCREMENT":
      return state.count + action.payload;
    case "counter/DECREMENT":
      return state.count - action.payload;
    default:
      return state;
  }
};
```

2. counterReducer CreateAction, CreateReducer

```jsx
export const counterReducer = createReducer({ count: 0 }, builder => {
  builder
    .addCase(increment, (state, action) => {
     state.count += action.payload,
    })
    .addCase(decrement, (state, action) => {
      state.count -= action.payload,
    });
});
```

3. Counter Slice

```js
const counterSlice = createSlice({
  name: "counter",
  initialState: { count: 0 },
  reducers: {
    increment: (state, action) => {
      state.count += action.payload;
    },
    decrement: (state, action) => {
      state.count -= action.payload;
    },
  },
});
```

1. FIlter

```jsx
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { changeFilterValue, resetFilter } from "@/redux/filtersReducer";

const Filter = () => {
  const filter = useSelector(state => state.filters.filter);
  const dispatch = useDispatch();

  return (
    <section>
      <h1>Filter</h1>
      <input
        type="text"
        value={filter}
        onChange={e => dispatch(changeFilterValue(e.target.value))}
      />
      <button type="reset" onClick={() => dispatch(resetFilter())}>
        Reset
      </button>
    </section>
  );
};

export default Filter;
```

```jsx
export const filtersReducer = (state = { filters: "" }, action) => {
  switch (action.type) {
    case "filters/changeValue":
      return {
        ...state,
        filters: action.payload,
      };

    default:
      return state;
  }
};
```

```jsx
export const filtersReducer = createReducer({ filter: "" }, builder => {
  builder
    .addCase(changeFilterValue, (state, action) => {
      state.filter = action.payload;
    })
    .addCase(resetFilter, (state, action) => {
      state.filter = "";
    });
});
```

```jsx
const filtersSlice = createSlice({
  name: "filters",
  initialState: { filter: "" },
  reducers: {
    changeFilterValue: (state, action) => {
      console.log(action);
      state.filter = action.payload;
    },
    resetFilter: (state, action) => {
      state.filter = "";
    },
  },
});

export const filtersReducer = filtersSlice.reducer;
export const { changeFilterValue, resetFilter } = filtersSlice.actions;
```

1. Lang vanilla

```jsx
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { changeLang } from "@/redux/actions";

const LangSwitcher = () => {
  const currentLang = useSelector(state => state.locale.lang);
  const dispatch = useDispatch();

  return (
    <div>
      <h3>Lang {currentLang}</h3>

      <select
        value={currentLang}
        onChange={e => dispatch(changeLang(e.target.value))}
      >
        <option value="uk">Uk</option>
        <option value="en">En</option>
        <option value="de">De</option>
      </select>
    </div>
  );
};

export default LangSwitcher;
```

```js
export const localeReducer = (state = { lang: "uk" }, action) => {
  switch (action.type) {
    case "locale/changeLang":
      return {
        ...state,
        lang: action.payload,
      };
```

```jsx
export const localeReducer = createReducer({ lang: "uk" }, builder => {
  builder.addCase(changeLang, (state, action) => {
    state.lang = action.payload;
  });
});
```

```jsx
const localeSlice = createSlice({
  name: "locale",
  initialState: { lang: "uk" },
  reducers: {
    changeLang: (state, action) => {
      state.lang = action.payload;
    },
  },
});
```
