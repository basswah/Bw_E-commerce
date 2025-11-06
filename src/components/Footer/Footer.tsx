import { Link } from "react-router-dom";
import "./Footer.css";
import { useTranslation } from "react-i18next";

const Footer = () => {
  const { t } = useTranslation();
  return (
    <footer>
      <div className="footer-h2">
        <h2>{t("footer_connected")}</h2>
      </div>
      <div className="footer-columns">
        <div className="footer-column">
          <div className="footer-title">
            <h2>{t("footer_company_name")}</h2>
            <div />
          </div>
          <p className="footer-text">{t("footer_organize")}</p>
        </div>
        <div className="footer-column">
          <div className="footer-title">
            <h2>{t("footer_products")}</h2>
            <div />
          </div>
          <Link to="/">{t("mdbootstrap")}</Link>
          <Link to="/">{t("mdwordpress")}</Link>
        </div>
        <div className="footer-column">
          <div className="footer-title">
            <h2>{t("footer_links")}</h2>
            <div />
          </div>
          <Link to="/">{t("footer_account")}</Link>
          <Link to="/">{t("footer_affiliate")}</Link>
        </div>
        <div className="footer-column">
          <div className="footer-title">
            <h2>{t("footer_contact")}</h2>
            <div />
          </div>
          <p className="footer-text">{t("new_york_address")}</p>
          <p className="footer-text">{t("info_email")}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
