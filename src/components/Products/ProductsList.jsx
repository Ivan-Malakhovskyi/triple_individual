import { useState } from "react";
import { useSelector } from "react-redux";
import { NotFoundProducts } from "./NotFoundProducts";
import { ProductItem } from "./ProductItem";
import {
  selectProducts,
  selectProductsSearch,
} from "@/redux/products/productsSelectors";

export const ProductsList = () => {
  const [counter, setCounter] = useState(0);
  const products = useSelector(selectProducts);
  const searchProducts = useSelector(selectProductsSearch);
  const filteredProducts = products.filter(({ title }) =>
    title.toLowerCase().includes(searchProducts.toLowerCase().trim()),
  );
  const totalWithDiscount = filteredProducts.reduce(
    (acc, { discountPercentage }) => (discountPercentage > 0 ? acc + 1 : acc),
    0,
  );

  if (!filteredProducts.length) {
    return <NotFoundProducts />;
  }

  return (
    <section className="h-100 h-custom">
      <button
        type="button"
        className="btn btn-primary"
        onClick={() => setCounter(prev => prev + 1)}
      >
        {counter}
      </button>
      <p>Total with discount: {totalWithDiscount}</p>
      {filteredProducts.map(product => (
        <ProductItem key={product.id} {...product} />
      ))}
    </section>
  );
};
