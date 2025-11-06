import "./Cartitem.css";
import { CiCircleMinus } from "react-icons/ci";
import { IoIosAddCircle } from "react-icons/io";
import { item } from "../types/Types";

const CartItem = (props: item) => {
  const price = `${props.price.toFixed(2)}`;
  return (
    <li className="cart-items">
      <div className="item-action">
        <IoIosAddCircle className="add-item" onClick={props.onAdd} />
        <span>{props.amount}</span>
        <CiCircleMinus className="remove-item" onClick={props.onRemove} />
      </div>
      <div className="item-info">
        <img src={props.img} alt={props.name} />
        <div>
          <p className="name">{props.name}</p>
          <p className="item-price">{price}</p>
        </div>
      </div>
      <div className="item-delet" onClick={props.deletItem}>
        X
      </div>
    </li>
  );
};

export default CartItem;
