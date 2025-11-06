import { useState } from "react";
import DropDown from "../../../../components/DropDown/DropDown";
import DropDownItems from "../../../../components/DropDown/DropDownItems";
import "./Pagination.css";
import { useItemsInPage } from "../../../../store/Store";
import { useTranslation } from "react-i18next";

const Pagination = () => {
  const [pagesBoxHandler, setPagesBoxHandler] = useState<boolean>(false);
  const { itemsInPage, setItemsInPage } = useItemsInPage();
  const { t } = useTranslation();

  return (
    <div>
      <DropDown
        className="items-in-page"
        placeholder={`${itemsInPage} ${t("per_page")}`}
        onClick={() => setPagesBoxHandler((prevState) => !prevState)}
      >
        {pagesBoxHandler && (
          <DropDownItems className="items-in-page-option">
            <div
              onClick={() => setItemsInPage(5)}
              className={itemsInPage === 5 ? "active" : ""}
            >
              {`5 ${t("per_page")}`}
            </div>
            <div
              onClick={() => setItemsInPage(10)}
              className={itemsInPage === 10 ? "active" : ""}
            >
              {`10 ${t("per_page")}`}
            </div>
            <div
              onClick={() => setItemsInPage(15)}
              className={itemsInPage === 15 ? "active" : ""}
            >
              {`15 ${t("per_page")}`}
            </div>
            <div
              onClick={() => setItemsInPage(20)}
              className={itemsInPage === 20 ? "active" : ""}
            >
              {`20 ${t("per_page")}`}
            </div>
            <div
              onClick={() => setItemsInPage(25)}
              className={itemsInPage === 25 ? "active" : ""}
            >
              {`25 ${t("per_page")}`}
            </div>
          </DropDownItems>
        )}
      </DropDown>
    </div>
  );
};

export default Pagination;
