import React, { useContext } from "react";
import { CartContext } from "../CardComponent";

export default function ProductCard() {
  const { dispatch } = useContext(CartContext);

  const product = {
    id: 1,
    name: "Laptop",
    price: 50000
  };

  return (
    <div>
      <h2>{product.name}</h2>
      <button
        onClick={() =>
          dispatch({
            type: "ADD_TO_CART",
            payload: product
          })
        }
      >
        Add To Cart
      </button>
    </div>
  );
}