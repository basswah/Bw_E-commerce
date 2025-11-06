import "./Cart.css";
import useCartStore from "../store/CartStore";
import CartItem from "./CartItem";
import Modal from "../UI/Modal/Modal";
import { FaCartShopping } from "react-icons/fa6";
import { Product_Item } from "../types/Types";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export const Cart = () => {
  const { t } = useTranslation();
  const { items, totalAmount, addItem, removeItem, deletItem } = useCartStore();
  const TotalAmount = `$${totalAmount.toFixed(2)}`;
  const hasItems = items.length > 0;

  const cartItemAddHandler = (item: Product_Item) => {
    addItem({ ...item, amount: 1 });
  };

  const cartItemRemoveHandler = (id: string) => {
    removeItem(id);
  };
  const cartItemDeletHandler = (id: string) => {
    deletItem(id);
  };

  const cartItems = (
    <ul className="cart-item">
      {items.map((item) => (
        <CartItem
          key={item.id}
          id={item.id}
          name={item.name}
          amount={item.amount}
          price={item.price}
          img={item.img}
          onAdd={cartItemAddHandler.bind(null, item)}
          onRemove={cartItemRemoveHandler.bind(null, item.id)}
          deletItem={cartItemDeletHandler.bind(null, item.id)}
        />
      ))}
    </ul>
  );

  return (
    <Modal>
      <div className="Cart-title">
        <h2>{t("cart_items")}</h2>
        <FaCartShopping />
      </div>
      {cartItems}
      <div className="total">
        <span>{t("total_amount")}</span>
        <span>{TotalAmount}</span>
      </div>
      <div className="actions">
        {hasItems && (
          <Link to="/checkout" className="buy-button">
            {t("buy")}
          </Link>
        )}
      </div>
    </Modal>
  );
};
