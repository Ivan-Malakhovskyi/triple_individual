import React, { useState } from "react";
import Balance from "../Balance";

const Account = () => {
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

      <button type="button" onClick={() => {}}>
        Deposit
      </button>
      <button type="button" onClick={() => {}}>
        Withdraw
      </button>
    </section>
  );
};
export default Account;
