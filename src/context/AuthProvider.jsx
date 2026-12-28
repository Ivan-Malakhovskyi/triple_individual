import { useState } from "react";
import authProvider from "./context";

const AuthProvider = ({ children }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState("");

  const login = (name, password) => {
    if (password === "123") {
      setIsLogin(true);
      setUsername(name);
    }
  };

  const logout = () => {
    setIsLogin(false);
    setUsername("");
  };

  const data = { isLogin, username, login, logout };

  return <authProvider.Provider value={data}>{children}</authProvider.Provider>;
};

export default AuthProvider;
