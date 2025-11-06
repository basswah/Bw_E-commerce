import { useItemsInPage } from "../../../../store/Store";
import Product from "../../../../components/product/Product";
import "./ProductItems.css";
import { useProducts } from "../../../../Hooks/useProducts";
import { useTranslation } from "react-i18next";

const Productitems = () => {
  const itemsInPage = useItemsInPage.getState().itemsInPage;
  const { t } = useTranslation();
  const { products, isLoading, error } = useProducts();

  if (isLoading) return <p>{t("loading")}</p>;

  if (error) return <p>{t("error")}</p>;

  return (
    <div className="product">
      {Array.from({ length: itemsInPage }).map((_, repIndex) => (
        <div key={repIndex}>
          {products.map((item) => (
            <Product
              id={item.id}
              key={item.id}
              amount={item.amount}
              name={item.name}
              img={item.img}
              price={item.price}
              prevPrice={item.prevPrice}
              brand={item.brand}
            />
          ))}
        </div>
      ))}
    </div>
  );
};

export default Productitems;
