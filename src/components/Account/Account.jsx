import React from "react";
import Balance from "../Balance";
import styles from "./Account.module.css";

const Account = () => {
  return (
    <section>
      <h1>Account</h1>

      <input type="number" name="balance" />

      <br />

      <Balance />

      <ul className={styles.btn_list}>
        <li>
          <button type="button">Withdraw</button>
        </li>
        <li>
          <button type="button">Deposit</button>
        </li>
      </ul>
    </section>
  );
};
export default Account;
