import { useModeHandler } from "../../store/Store";
import DropDown from "../hoverDropDown/HoverDropDown";
import DropdownItem from "../hoverDropDown/HoverDropDownItem";
import { useTranslation } from "react-i18next";

const ChangeMode = () => {
  const { t } = useTranslation();
  const { mode, setMode } = useModeHandler();

  return (
    <DropDown title={mode}>
      <DropdownItem onClick={() => setMode("light")}>{t("light")}</DropdownItem>
      <DropdownItem onClick={() => setMode("Dark")}>{t("dark")}</DropdownItem>
    </DropDown>
  );
};

export default ChangeMode;
