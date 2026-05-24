import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { BrowserRouter } from "react-router-dom";
import StoreContextProvider from "./context/storeContext";
import WishlistContextProvider from "./context/WishlistContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <StoreContextProvider>
      <WishlistContextProvider>
        <App />
      </WishlistContextProvider>
    </StoreContextProvider>
  </BrowserRouter>
);

