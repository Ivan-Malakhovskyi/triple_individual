1. Store

```jsx
import { combineReducers, createStore } from "redux";
import { devToolsEnhancer } from "@redux-devtools/extension";
import { accountReducer } from "./accountReducer";
import { localeReducer } from "./localeReducer";

const enhancer = devToolsEnhancer();

const rootReducer = combineReducers({
  account: accountReducer,
  locale: localeReducer,
});

export const store = createStore(rootReducer, enhancer);
```

1. AccountReducer.js

```jsx
export const accountReducer = (state = { balance: 0 }, action) => {
  console.log("🚀 ~ accountReducer ~ action:", action);
  switch (action.type) {
    case "account/deposit":
      return {
        ...state,
        balance: state.balance + action.payload,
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

export const deposit = value => {
  return {
    type: "account/deposit",
    payload: value,
  };
};

export const withdraw = value => {
  return {
    type: "account/withdraw",
    payload: value,
  };
};
```

Account.jsx

```jsx
export const Account = () => {
  const dispatch = useDispatch();
  const [value, setValue] = useState(0);

  return (
    <div>
      <input
        type="number"
        value={value}
        onChange={e => setValue(Number(e.target.value))}
      />

      <Balance />

      <button type="button" onClick={() => dispatch(deposit(value))}>
        Deposit
      </button>
      <button type="button" onClick={() => dispatch(withdraw(value))}>
        Withdraw
      </button>
    </div>
  );
};
```

Balance.jsx

```jsx
import { useSelector } from "react-redux";

export const Balance = () => {
  const balance = useSelector(state => state.account.balance);
  return <div>Balance {balance}</div>;
};
```

2. LocaleReducer.jsx

```jsx
export const localeReducer = (state = { lang: "uk" }, action) => {
  console.log("🚀 ~ localeReducer ~ action:", action);
  switch (action.type) {
    case "locale/changeLang":
      return {
        ...state,
        lang: action.payload,
      };

    default:
      return state;
  }
};

export const changeLang = value => {
  return {
    type: "locale/changeLang",
    payload: value,
  };
};
```

LangSwitcher.jsx

```jsx
import { useDispatch, useSelector } from "react-redux";
import { changeLang } from "./redux/localeReducer";

export const LangSwitcher = () => {
  const lang = useSelector(state => state.locale.lang);
  const dispatch = useDispatch();

  return (
    <div>
      LangSwitcher
      <select value={lang} onChange={e => dispatch(changeLang(e.target.value))}>
        <option value="en">EN</option>
        <option value="uk">UK</option>
        <option value="pl">PL</option>
      </select>
    </div>
  );
};
```
