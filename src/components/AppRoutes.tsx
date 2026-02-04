import { Route, Routes } from "react-router-dom";
import { MainPage } from "../pages/MainPage";

import { ProductCard } from "./ProductCard/ProductCard";
import { AddFormPage } from "../pages/AddFormPage";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<MainPage />}>
        <Route path="/products/:id" element={<ProductCard />} />
      </Route>
      <Route path="/create-product" element={<AddFormPage />}></Route>
    </Routes>
  );
}

export default AppRoutes;
