import Header from "./Header/Header";
import "./Hero.css";
import Banners from "./Banners/Banners";
import SpecialProperties from "./specialProperties/specialProperties";
import Categories from "./Categories/Categories";

const Hero = () => {
  return (
    <div className="hero">
      <Header />
      <div>
        <Banners />
        <SpecialProperties />
        <Categories />
      </div>
    </div>
  );
};

export default Hero;
