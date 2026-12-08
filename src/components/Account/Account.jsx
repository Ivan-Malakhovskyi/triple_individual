import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { deposit, withdraw } from "@/redux/actions";
import Balance from "../Balance";

const Account = () => {
  const dispatch = useDispatch();
  const [value, setValue] = useState();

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
