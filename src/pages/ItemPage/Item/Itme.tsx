import { useState } from "react";
import { IoIosArrowForward } from "react-icons/io";
import "./Item.css";
import { FaStar } from "react-icons/fa";
import { FaRegStarHalfStroke } from "react-icons/fa6";
import useCartStore from "../../../store/CartStore";
import { useParams } from "react-router-dom";
import { useProduct } from "../../../Hooks/useProduct";
import { useTranslation } from "react-i18next";

const Itme = () => {
  const { t } = useTranslation();
  const addItem = useCartStore.getState().addItem;
  const [showdescriptionHandler, setShowdescriptionHandler] =
    useState<boolean>(false);

  const { id } = useParams<{ id: string }>();
  const { product, isLoading, error } = useProduct(id);
  const addToCartHandler = () => {
    addItem({
      id: product!.id,
      name: product!.name,
      amount: 1,
      price: product!.price,
      img: product!.img,
    });
  };

  if (isLoading) return <p>{t("loading")}</p>;
  if (error) return <p>{t("error")}</p>;

  return (
    <div className="item">
      <div className="item-img">
        <img src={product!.img} alt={product!.name} />
      </div>
      <div className="item-description">
        <h2>{product!.name}</h2>
        <h3>{t("brand_label")} {product!.brand}</h3>
        <div className="rated">
          <FaStar />
          <FaStar />
          <FaStar />
          <FaStar />
          <FaRegStarHalfStroke />
        </div>
        <div className="description">
          <p>{t("description")}</p>
          <IoIosArrowForward
            className={showdescriptionHandler == true ? " arrow-rotate" : ""}
          />
          <div
            className="text-description"
            onClick={() => setShowdescriptionHandler((prev) => !prev)}
          >
            <p className="show description">{t("wireless_bluetooth_headset")}</p>
            {showdescriptionHandler && (
              <p className="hide-description">
                {t("headset_description")}
              </p>
            )}
          </div>
        </div>
        <div className="item-price">{t("price_label")} {`${product!.price} $`}</div>
        <div onClick={addToCartHandler} className="add-to-cart-button">
          <button>{t("add_to_cart")}</button>
        </div>
      </div>
    </div>
  );
};

export default Itme;
