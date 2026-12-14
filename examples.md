1. npm i redux-persist

```js
const persistConfig = {
  key: "filters",
  storage,
};
const persistedFiltersReducer = persistReducer(persistConfig, filtersReducer);

export const store = configureStore({
  reducer: {
    tasks: tasksReducer,
    filters: persistedFiltersReducer,
  },
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoreActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);
```

middleware - функція(проміжний обробник) яка стоїть, між відправкою екшена і
доставкою його в редюсер

main.jsx

```js
import { PersistGate } from "redux-persist/integration/react";

<PersistGate loading={<div>Loading ...</div>} persistor={persistor}>
  <App />
</PersistGate>;
```

REdux-persist починає слідкувати за стейтом за який відповідає редюсер

persistedFiltersReducer() - воно знає, що там є стейт початквий і бере даний
стейт і зберігає в localStorage Якщо початкове в localStorage було 10 воно
візьме прочитає з localStorage І буде 10, при перезавантаженні сторінки

BLACKLIST & WHITELIST

1. зберегти все крім чогось blacklist: ["b"] - все крім c

```js
{
a: {
    b: {
      qer: [],
      c: {
        d: 10,
      },
    },
  },
}
```

2. тільки щось з переліку whitelist: ["qer"] -тільки це

```js
const filtersInitState = {
  status: statusFilters.all,
  a: {
    b: {
      qer: [],
      c: {
        d: 10,
      },
    },
  },
  qwerty: [{ newFilter: "" }],
};

whitelist: ["status"],

blacklist: ["qwerty"],
```

При цьому інші властивості зберігаються

blacklist: ["lang", "a"],

REFACTOR

Переносимо все з store в slice

```js
const persistConfig = {
  key: "filters",
  storage,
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

export const filtersReducer = filtersSlice.reducer;
export const persistedFiltersReducer = persistReducer(
  persistConfig,
  filtersReducer,
);
```

REHYDRATE

    Тут "гідрація" означає: прочитати збережений стейт зі storage (localStorage/AsyncStorage/etc.) і влити його назад у Redux store перед першим рендером UI. Ніякого DOM тут немає, це чиста робота зі стейтом.

PersistGate вирішує саме це: він підписується на persistor і не рендерить
children, доки bootstrapped !== true

Офіційна документація описує два режими: loading prop показує заданий компонент,
поки персистенс не завершено, а після завершення рендерить children;
альтернативно можна передати children як функцію, яка отримує аргумент
bootstrapped — це зручно для transition-анімацій замість жорсткого перемикання.

Take a look at the logic that dispatched this action: {type: 'persist/PERSIST',
register: ƒ, rehydrate: ƒ}

У redux-persistв в action записується декілька функцій

Не дуже добре, але це нічого не ламає і це необхідно, щоб бібліотека працювала,
тому необхідно декілька типів екшенів ігнорувати, щоб Redux на них не реагував

Для цього необхідно

https://redux-toolkit.js.org/usage/usage-guide#working-with-non-serializable-data

```js
import {
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from "redux-persist";
```

Якщо приходить якийсь тип екшенів з тих, які ми передали => ігнорую => йду далі

ПОмилка вискакує тоді, коли до ред'юсера доходять екшени в якому є функції fn()

Action - серіалізована сутність (на якій можна застосувати JSON.sringify())
