1. **Getting started**

- redux
- react-redux
- @redux-devtools/extension

2. **CreateStore**

3. **get State** (useSelector)TaskList.jsx

4. **Actions**

5. **Send actions**

6. **Reducers**

**Root reducer**

ПОЧАТКОВИЙ СТАН: при ініціалізації стора (екшен @@INIT у Redux DevTools) всім
редюсерам у якості значення стану передається undefined. Тому кожному редюсеру
необхідно вказати значення за замовчуванням для параметра state, яке стане
початковим станом програми.

**Правила редюсерів​**

Редюсери повинні бути чистими функціями та дотримуватися списку правил:

Не можна змінювати аргументи (state та action). Редюсери мають лише обчислювати
нове значення стану з урахуванням цих аргументів. Не можна змінювати стан
(state). Натомість редюсери повинні робити оновлення, копіюючи існуючий стан та
вносячи зміни до копії. Редюсери не повинні виконувати жодних «побічних
ефектів». Наприклад, запуск таймера, виконання HTTP-запиту, зміна значення поза
функцією або її аргументів, генерація випадкових чисел чи рядків тощо.

# Q&A

1. What is redux ? - Global state, props drilling
2. Flow data in redux vs react ?
3. Explain flow data on schema in notes ?
4. Advantages/disadvantages ?

disadvantages

1. New library
2. Boilerplate code

Advantages

1. Global state
2. Community
