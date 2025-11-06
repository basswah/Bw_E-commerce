import LogInForms from "./LogInForms/LogInForms";
import "./LogInPage.css";
import drawImg from "./draw2.svg";

const LogInPage = () => {
  return (
    <div className="log-in-page">
      <div className="log-in-page-box">
        <div className="log-in-page-img">
          <img src={drawImg} alt="drawImg" />
        </div>
        <div className="log-in-page-header">
          <div>
            <h2>Log In</h2>
            <p>Welcome back, please login to your account.</p>
          </div>
          <div className="log-in-page-forms">
            <LogInForms />
          </div>
          <div className="log-in-page-footer">
           
            <p>Karim aldeen © 2022 | All Rights Reserved</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LogInPage;
