import { useState } from "react";
import DropDown from "../../../components/DropDown/DropDown";
import DropDownItems from "../../../components/DropDown/DropDownItems";
import "./Header.css";
import { MdOutlineGridView } from "react-icons/md";
import { IoIosList } from "react-icons/io";
import { useViewItemsHandler } from "../../../store/Store";
import { Sort_Placeholder, ViewEnum } from "../../../enum/theme";
import { useTranslation } from "react-i18next";

const Header = () => {
  const { t } = useTranslation();
  const [placeholder, setPlaceholder] = useState<string>(t("relevance"));
  const [sortBoxHandler, setSortBoxHandler] = useState<boolean>(false);
  const { viewHandler, setViewHandler } = useViewItemsHandler();

  return (
    <div className="header">
      <div className="header-box">
        <div className="text">
          <h4>{t("searching_for")} " {t("mobile_phone")} "</h4>
          <p>{t("results_found_count")}</p>
        </div>
        <div className="sort-view">
          <div className="sort">
            <p>{t("sort_by")}</p>
            <DropDown
              onClick={() => setSortBoxHandler((prevState) => !prevState)}
              className="sort-box"
              placeholder={placeholder}
            >
              {sortBoxHandler && (
                <DropDownItems className="sort-options">
                  <div
                    onClick={() => setPlaceholder(Sort_Placeholder.RELEVANCE)}
                    className={
                      placeholder === Sort_Placeholder.RELEVANCE ? "active" : ""
                    }
                  >
                    {t("relevance")}
                  </div>
                  <div
                    onClick={() => setPlaceholder(Sort_Placeholder.DATA)}
                    className={
                      placeholder === Sort_Placeholder.DATA ? "active" : ""
                    }
                  >
                    {t("date")}
                  </div>
                  <div
                    onClick={() =>
                      setPlaceholder(Sort_Placeholder.PRICE_TO_LOW)
                    }
                    className={
                      placeholder === Sort_Placeholder.PRICE_TO_LOW
                        ? "active"
                        : ""
                    }
                  >
                    {t("price_to_low")}
                  </div>
                  <div
                    onClick={() =>
                      setPlaceholder(Sort_Placeholder.PRICE_TO_HIGH)
                    }
                    className={
                      placeholder === Sort_Placeholder.PRICE_TO_HIGH
                        ? "active"
                        : ""
                    }
                  >
                    {t("price_to_high")}
                  </div>
                </DropDownItems>
              )}
            </DropDown>
          </div>
          <div className="view">
            <p>{t("view")}</p>
            <MdOutlineGridView
              className={viewHandler === ViewEnum.GRID_VIEW ? "selected" : ""}
              onClick={() => setViewHandler(ViewEnum.GRID_VIEW)}
            />
            <IoIosList
              className={viewHandler === ViewEnum.LIST_VIEW ? "selected" : ""}
              onClick={() => setViewHandler(ViewEnum.LIST_VIEW)}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
