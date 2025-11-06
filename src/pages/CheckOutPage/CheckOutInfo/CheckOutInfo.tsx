import useCartStore from "../../../store/CartStore";
import CartItem from "../../../Cart/CartItem";
import { Product_Item } from "../../../types/Types";
import { useCheckoutStore } from "../../../store/CheckoutStore";
import { useTranslation } from "react-i18next";

const CheckOutInfo = () => {
  const { t } = useTranslation();
  const setStep = useCheckoutStore((state) => state.setStep);
  const items = useCartStore((state) => state.items);
  const addItem = useCartStore((state) => state.addItem);
  const removeItem = useCartStore((state) => state.removeItem);
  const deletItem = useCartStore((state) => state.deletItem);

  const cartItemAddHandler = (item: Product_Item) => {
    addItem({ ...item, amount: 1 });
  };

  const cartItemRemoveHandler = (id: string) => {
    removeItem(id);
  };
  const cartItemDeletHandler = (id: string) => {
    deletItem(id);
  };

  return (
    <div>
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
      <button
        className="update-comments-button"
        onClick={() => {
          setStep(2);
        }}
      >
        {t("add_your_details")}
      </button>
    </div>
  );
};

export default CheckOutInfo;
