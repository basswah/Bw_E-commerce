import Body from "./Body/Body";
import Header from "./Header/Header";
import ProductFooter from "./productFooter/ProductFooter";
import "./Products.css";

const Products = () => {
  return (
    <div className="product-page">
      <Header />
      <Body />
      <ProductFooter />
    </div>
  );
};

export default Products;
