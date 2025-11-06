import { IoIosFlash } from "react-icons/io";
import "./ProductSection.css";
import Product from "../../../components/product/Product";
import { Link } from "react-router-dom";
import { useProducts } from "../../../Hooks/useProducts";
import { Product_Item } from "../../../types/Types";
import { useTranslation } from "react-i18next";

const ProductSection = () => {
  const { products, isLoading, error } = useProducts();
  const { t } = useTranslation();

  if (isLoading) return <p>{t("loading")}</p>;
  if (error) return <p>{t("error")}</p>;

  return (
    <div className="ProductSection">
      <div className="title-section">
        <div className="title">
          <IoIosFlash className="title-icon" />
          <h1>{t("products")}</h1>
        </div>
        <div className="see-more">
          <Link to="/Producrt" onClick={() => window.scrollTo(0, 0)}>
            {t("see_more")}
          </Link>
        </div>
      </div>
      <div className="Product-cards">
        {products!.map((item: Product_Item) => (
          <Product
            id={item.id}
            key={item.id}
            amount={item.amount}
            name={item.name}
            img={item.img}
            price={item.price}
            prevPrice={item.prevPrice}
            brand={item.brand}
            forceGrid
          />
        ))}
      </div>
    </div>
  );
};

export default ProductSection;
