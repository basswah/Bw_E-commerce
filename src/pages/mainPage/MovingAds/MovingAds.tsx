import "./MovingAds.css";
import { useTranslation } from "react-i18next";

const MovingAds = () => {
  const { t } = useTranslation();
  return (
    <div className="moves-ads">
      <div className="ads-left">{t("black_friday")}</div>
      <div className="ads-right">
        <span data-text={t("pay_only")} className="ads-right-text">
          {t("see_more")}
        </span>
      </div>
    </div>
  );
};

export default MovingAds;
