import { FaFacebook, FaGoogle, FaInstagram } from "react-icons/fa";
import "./Navbar.css";
import ChangeLang from "./ChangeLang";
import ChangeMode from "./ChangeMode";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

const Navbar = () => {
  const { t } = useTranslation();
  return (
    <nav className="navbar">
      <div className="navbar-logo">
         <Link to="/">
         {t("bw")}
         </Link>
         </div>
      <div className="navbar-options">
        <div className="navbar_drop-down">
          <ChangeLang />
          <ChangeMode />
        </div>
        <div className="social-media">
          <FaFacebook className="social-media-icon" />
          <FaInstagram className="social-media-icon" />
          <FaGoogle className="social-media-icon" />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
