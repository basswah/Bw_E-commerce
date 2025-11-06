import { FaEye, FaHeart, FaPlus, FaStar } from "react-icons/fa";
import "./Product.css";
import { FaRegStarHalfStroke } from "react-icons/fa6";
import { useViewItemsHandler } from "../../store/Store";
import useCartStore from "../../store/CartStore";
import { Link } from "react-router-dom";
import { Product_Item } from "../../types/Types";
import { ViewEnum } from "../../enum/theme";
import { useTranslation } from "react-i18next";

const Product = ({
  id,
  name,
  price,
  img,
  prevPrice,
  forceGrid,
}: Product_Item) => {
  const addItem = useCartStore.getState().addItem;
  const { viewHandler } = useViewItemsHandler();
  const { t } = useTranslation();

  const addToCartHandler = () => {
    addItem({
      id: id,
      name: name,
      amount: 1,
      price: price,
      img: img,
    });
  };

  return (
    <div
      className={
        viewHandler === ViewEnum.GRID_VIEW || forceGrid
          ? ViewEnum.GRID_VIEW
          : ViewEnum.LIST_VIEW
      }
    >
      <p className="pro-sale">{t("sale_15_off")}</p>
      <div className="pro-icons">
        <Link to={`/Producrt/${id}`} onClick={() => window.scrollTo(0, 0)}>
          <FaEye className="pro-show-item" />
        </Link>
        <FaHeart className="pro-love" />
      </div>
      <img src={img} alt="cardImg" />
      <div>
        <h1 className="pro-proudect-title">{name}</h1>
        <div className="pro-stars">
          <FaStar />
          <FaStar />
          <FaStar />
          <FaStar />
          <FaRegStarHalfStroke />
        </div>
        <div className="pro-price-addToCart">
          <div className="pro-price">
            <p>
              {`${price} $`}
            </p>
            <p className="pro-offer">
              {prevPrice}
            </p>
          </div>
          <div className="pro-add-to-cart" onClick={addToCartHandler}>
            <FaPlus />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Product;
