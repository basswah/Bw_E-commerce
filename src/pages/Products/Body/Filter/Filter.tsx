import { useState } from "react";
import DropDown from "../../../../components/DropDown/DropDown";
import DropDownItems from "../../../../components/DropDown/DropDownItems";
import "./Filter.css";
import { TbMathGreater } from "react-icons/tb";
import { useTranslation } from "react-i18next";

const Filter = () => {
  const { t } = useTranslation();
  const [placeholder, setPlaceholder] = useState<string>(t("lucy"));
  const [showCategoriesBox, setShowCategoriesBox] = useState<boolean>(false);

  return (
    <div className="filter">
      <div className="filter-box">
        <h3 className="filter-title">{t("products_filter")}</h3>
        <div className="bar" />
        <div className="categories">
          <h4 className="filter-title">{t("categories")}</h4>
          <DropDown
            className="categories-box"
            placeholder={placeholder}
            onClick={() => setShowCategoriesBox((prevstate) => !prevstate)}
          >
            {showCategoriesBox && (
              <DropDownItems className="categories-options">
                <div
                  className={placeholder === t("lucy") ? "active" : ""}
                  onClick={() => setPlaceholder(t("lucy"))}
                >
                  {t("lucy")}
                </div>
                <div
                  className={placeholder === t("jack") ? "active" : ""}
                  onClick={() => setPlaceholder(t("jack"))}
                >
                  {t("jack")}
                </div>
              </DropDownItems>
            )}
          </DropDown>
        </div>
        <div className="brand">
          <h4 className="filter-title">{t("brand")}</h4>
          <div className="brand-option">
            <input type="radio" name="brand" />
            <span>{t("option_a")}</span>
          </div>
          <div className="brand-option">
            <input type="radio" name="brand" />
            <span>{t("option_b")}</span>
          </div>
          <div className="brand-option">
            <input type="radio" name="brand" />
            <span>{t("option_c")}</span>
          </div>
        </div>
        <div className="price-range">
          <h4 className="filter-title">{t("price_range")}</h4>
          <div className="price-range-boxs">
            <div className="price-input">
              <input type="number" defaultValue={0} min={0} max={1000} />
            </div>
            <TbMathGreater />
            <div className="price-input">
              <input type="number" defaultValue={250} min={0} max={1000} />
            </div>
          </div>
        </div>
        <div className="ratings">
          <h4 className="filter-title">{t("ratings")}</h4>
        </div>
      </div>
    </div>
  );
};

export default Filter;
