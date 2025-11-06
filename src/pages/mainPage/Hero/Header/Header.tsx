import { IoPersonOutline } from "react-icons/io5";
import "./Header.css";
import { AiOutlineShoppingCart } from "react-icons/ai";

import InputSearch from "../../InputSerch/InputSearch";
import { Link } from "react-router-dom";
import { useShowCart } from "../../../../store/Store";
import useCartStore from "../../../../store/CartStore";

const Header = () => {
  const { items } = useCartStore();

  const numberOfCartItems = items.reduce((curNumber, item) => {
    return curNumber + item.amount;
  }, 0);

  const { setShowCart } = useShowCart();
  return (
    <div className="header">
      <div className="search-input">
        <InputSearch />
      </div>
      <div className="buttons">
        <div className="cart-icon" onClick={() => setShowCart(true)}>
          <AiOutlineShoppingCart />
          {numberOfCartItems > 0 && (
            <p className="number-of-cart-items">{numberOfCartItems}</p>
          )}
        </div>
        <div>
          <Link to="/logIn">
            <IoPersonOutline />
          </Link>
        </div>
      </div>

      <div></div>
    </div>
  );
};

export default Header;
