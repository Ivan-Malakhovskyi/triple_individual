```jsx
export const selectFilteredProducts = createSelector(
  [selectProducts, selectProductsSearch],
  (products, search) => {
    console.log("selectFilteredProducts");
    return products.filter(({ title }) =>
      title.toLowerCase().includes(search.toLowerCase().trim()),
    );
  },
);

export const selectTotalWithDiscount = createSelector(
  selectFilteredProducts,
  filteredProducts => {
    return filteredProducts.reduce(
      (acc, { discountPercentage }) => (discountPercentage > 0 ? acc + 1 : acc),
      0,
    );
  },
);
```
