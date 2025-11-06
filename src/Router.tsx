import Layout from "./Layout/Layout";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainPage from "./pages/mainPage/mainPage";
import Error404 from "./pages/Error404/Error404";
import Producrt from "./pages/Products/Products";
import ItemPage from "./pages/ItemPage/ItemPage";
import LogInPage from "./pages/LogInPage/LogInPage";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";
import AddProudect from "./pages/AddProductPage/AddProductPage";
import CheckOutPage from "./pages/CheckOutPage/CheckOutPage";

const Router = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<MainPage />} />
          <Route path="/Producrt" element={<Producrt />} />
          <Route path="*" element={<Error404 />} />
          <Route path="/Producrt/:id" element={<ItemPage />} />
          <Route path="/checkout" element={<CheckOutPage />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/addProduct" element={<AddProudect />} />
          </Route>
        </Route>
        <Route path="/login" element={<LogInPage />} />
      </Routes>
    </BrowserRouter>
  );
};

export default Router;
