import Item from "./Item/Itme";
import "./ItemPage.css";
import { Link } from "react-router-dom";
import Product from "../../components/product/Product";
import { useProducts } from "../../Hooks/useProducts";
import { useTranslation } from "react-i18next";

const ItemPage = () => {
  const { products, isLoading, error } = useProducts();
  const { t } = useTranslation();

  if (isLoading) return <p>{t("loading")}</p>;
  if (error) return <p>{t("error")}</p>;

  if (!Array.isArray(products)) {
    console.error("Data is not an array!", products);
    return <p>{t("no_products")}</p>;
  }
  return (
    <div className="item-page">
      <Item />
      <div className="more-items-title">
        <div>
          <p>{t("title")}</p>
        </div>
        <div>
          <Link to="/Producrt" onClick={() => window.scrollTo(0, 0)}>
            {t("see_more")}
          </Link>
        </div>
      </div>
      <div>
        {Array.from({ length: 3 }).map((_, repIndex) => (
          <div key={repIndex} className="more-items">
            {products.map((item) => (
              <Product
                id={item.id}
                key={item.id}
                name={item.name}
                img={item.img}
                price={item.price}
                prevPrice={item.prevPrice}
                brand={item.brand}
                amount={1}
                forceGrid
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ItemPage;
