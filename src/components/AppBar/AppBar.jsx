import LangSwitcher from "../LangSwitcher";
import Navigation from "../Navigation";
import styles from "./AppBar.module.css";

export default function AppBar() {
  return (
    <header className={styles.header}>
      <Navigation />
      <LangSwitcher />
    </header>
  );
}
