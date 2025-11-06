import Hero from "./Hero/Hero";
import MovingAds from "./MovingAds/MovingAds";
import ProductSection from "./ProductSection/ProductSection";
import "./mainPage.css";

const MainPage = () => {
  return (
    <div className="main-page">
      <Hero />
      <MovingAds />
      <ProductSection />
    </div>
  );
};

export default MainPage;
