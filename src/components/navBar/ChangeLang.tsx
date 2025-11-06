import i18n from "i18next";
import { useEffect } from "react";
import { useLanguageStore } from "../../store/Store";
import HoverDropDown from "../hoverDropDown/HoverDropDown";
import HoverDropdownItem from "../hoverDropDown/HoverDropDownItem";
import { useTranslation } from "react-i18next";

const ChangeLangButton = () => {
  const { t } = useTranslation();
  const { language, setLanguage } = useLanguageStore();

  useEffect(() => {
    window.document.dir = i18n.dir(language);
    i18n
      .changeLanguage(language)
      .catch((error) => console.error("Error changing language:", error));
  }, [language]);

  return (
    <>
      <HoverDropDown title={language}>
        <HoverDropdownItem onClick={() => setLanguage("en")}>
          {t("en")}
        </HoverDropdownItem>
        <HoverDropdownItem onClick={() => setLanguage("ar")}>
          {t("ar")}
        </HoverDropdownItem>
      </HoverDropDown>
    </>
  );
};

export default ChangeLangButton;
