import { Routes, Route } from "react-router-dom";

import Home from "../pages/user/Home";
import Shop from "../pages/user/Shop";
import Cart from "../pages/user/Cart";
import Login from "../pages/user/Login";
import Signup from "../pages/user/Signup";
import NotFound from "../pages/user/NotFound";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/shop" element={<Shop />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;