import "./specialProperties.css";
import { RiMotorbikeFill } from "react-icons/ri";
import { TbCoinYenFilled } from "react-icons/tb";
import { CiCalendarDate } from "react-icons/ci";
import { FaMoneyBill } from "react-icons/fa";
import { useTranslation } from "react-i18next";

const SpecialProperties = () => {
  const { t } = useTranslation();
  return (
    <>
      <div className="special_properties">
        <div className="special_property">
          <RiMotorbikeFill />
          <div>
            <h5>{t("fast_delivery")}</h5>
            <p>{t("start_from")}</p>
          </div>
        </div>
        <div className="special_property">
          <FaMoneyBill />
          <div>
            <h5>{t("money_guarantee")}</h5>
            <p>{t("days_back")}</p>
          </div>
        </div>
        <div className="special_property">
          <CiCalendarDate />
          <div>
            <h5>{t("days")}</h5>
            <p>{t("for_free_return")}</p>
          </div>
        </div>
        <div className="special_property">
          <TbCoinYenFilled />
          <div>
            <h5>{t("payment")}</h5>
            <p>{t("secure_system")}</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default SpecialProperties;
