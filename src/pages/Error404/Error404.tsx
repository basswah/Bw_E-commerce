import { Link } from "react-router-dom";
import "./Error404.css";
import { BiError } from "react-icons/bi";
import { useTranslation } from "react-i18next";

const Error404 = () => {
  const { t } = useTranslation();
  return (
    <div className="Error-page">
      <div className="error-text">
        <p>{t("this_page_not_found")}</p>
        <BiError />
      </div>
      <Link to="/" className="btn-back">
        {t("go_back")}
      </Link>
    </div>
  );
};

export default Error404;
