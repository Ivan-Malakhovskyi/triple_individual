import { decrement, increment } from "@/redux/actions";
import React from "react";
import { useDispatch, useSelector } from "react-redux";

const Counter = () => {
  const count = useSelector(state => state.counter);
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
