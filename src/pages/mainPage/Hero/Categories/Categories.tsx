import "./Categories.css";
import ToysImg from "./images/cat1.jpg";
import SportsImg from "./images/cat2.jpg";
import GamingImg from "./images/cat3.jpg";
import FurnitureImg from "./images/cat4.jpg";
import FashionImg from "./images/cat5.jpg";
import { useTranslation } from "react-i18next";

const Categories = () => {
  const { t } = useTranslation();
  return (
    <div className="Categories">
      <div className="Categorie">
        <img src={ToysImg} alt="ToysImg" />
        <a href="">{t("toys")}</a>
      </div>
      <div className="Categorie">
        <img src={SportsImg} alt="SportsImg" />
        <a href="">{t("sports")}</a>
      </div>
      <div className="Categorie">
        <img src={GamingImg} alt="GamingImg" />
        <a href="">{t("gaming")}</a>
      </div>
      <div className="Categorie">
        <img src={FurnitureImg} alt="FurnitureImg" />
        <a href="">{t("furniture")}</a>
      </div>
      <div className="Categorie">
        <img src={FashionImg} alt="FashionImg" />
        <a href="">{t("fashion")}</a>
      </div>
    </div>
  );
};

export default Categories;
