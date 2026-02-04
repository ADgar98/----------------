import { Route, Routes } from "react-router-dom";
import { MainPage } from "../pages/MainPage";

import { ProductCard } from "./ProductCard/ProductCard";
import { AddFormPage } from "../pages/AddFormPage";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/test-work" element={<MainPage />}>
        <Route path="/test-work/products/:id" element={<ProductCard />} />
      </Route>
      <Route path="/test-work/create-product" element={<AddFormPage />}></Route>
    </Routes>
  );
}

export default AppRoutes;
