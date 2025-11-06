import "./Banners.css";
import bannerImg1 from "./images/banner1.jpg";
import adImg1 from "./images/ad1.jpg";
import adImg2 from "./images/ad2.jpg";
import { MdArrowOutward } from "react-icons/md";
import { useTranslation } from "react-i18next";

const Banners = () => {
  const { t } = useTranslation();
  return (
    <>
      <div className="banners">
        <div className="first-banner">
          <img src={bannerImg1} alt="banner-img1" className="banner-img1" />
          <div className="banner-info">
            <h1>{t("new_arrivals")}</h1>
            <h2>
              {t("summer_sale")}
              <br />
              <strong>{t("off_20")}</strong>
            </h2>
            <a href="">
              {t("shop_now")} <MdArrowOutward />
            </a>
          </div>
        </div>
        <div className="hero-ads-section">
          <div className="Ad-container">
            <img src={adImg1} alt="Ad-img" className="Ad-img" />
            <div className="Ad-info">
              <h4>{t("new_arrivals")}</h4>
              <h5>
                {t("summer_sale")}
                <br />
                <strong>{t("off_20")}</strong>
              </h5>
              <a href="">
                {t("shop_now")} <MdArrowOutward />
              </a>
            </div>
          </div>
          <div className="Ad-container">
            <img src={adImg2} alt="Ad-img" className="Ad-img" />
            <div className="Ad-info">
              <h4>{t("new_arrivals")}</h4>
              <h5>
                {t("summer_sale")}
                <br />
                <strong>{t("off_20")}</strong>
              </h5>
              <a href="">
                {t("shop_now")} <MdArrowOutward />
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Banners;
