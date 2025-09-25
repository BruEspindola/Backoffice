import { BrowserRouter, Routes, Route } from "react-router-dom";
import SignInSide from "./pages/admin/login";
import Dashboard from "./pages/admin/dashboard";
import PrivateRoute from "./services/wAuth";
import ProductsList from "./pages/admin/products";
import RegisterProduct from "./pages/admin/products/products.register";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<SignInSide />} />
        
        <Route
          path="/admin"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        /> 

        <Route
          path="/admin/products/*"
          element={
            <PrivateRoute>
              <Routes>
                <Route path="" element={<ProductsList />} />
                <Route path="/register" element={<RegisterProduct />} />
              </Routes>
            </PrivateRoute>
          }
        />
       
      </Routes>
    </BrowserRouter>
  );
}