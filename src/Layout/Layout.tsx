import { Outlet } from "react-router-dom";
import Footer from "../components/Footer/Footer";
import Navbar from "../components/navBar/Navbar";
import { useModeHandler, useShowCart } from "../store/Store";
import "./Layout.css";
import { Cart } from "../Cart/Cart";
import { ThemeEnum } from "../enum/theme";

const Layout = () => {
  const { mode } = useModeHandler();
  const { showCart } = useShowCart();
  return (
    <div className={mode === "light" ? ThemeEnum.LIGHT : ThemeEnum.DARK}>
      {showCart && <Cart />}
      <Navbar />
      <Outlet />
      <Footer />
    </div>
  );
};

export default Layout;
