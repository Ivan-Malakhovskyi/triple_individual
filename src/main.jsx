import ReactDOM from "react-dom/client";
import App from "./App";
import React from "react";
import "./index.css";
import "react-toastify/dist/ReactToastify.css";
import { persistore, store } from "./redux/store";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { BrowserRouter } from "react-router";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter basename="/triple_individual">
      <Provider store={store}>
        <PersistGate persistor={persistore}>
          <App />
        </PersistGate>
      </Provider>
    </BrowserRouter>
  </React.StrictMode>,
);
