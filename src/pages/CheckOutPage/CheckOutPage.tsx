import useCartStore from "../../store/CartStore";
import { useCheckoutStore } from "../../store/CheckoutStore";
import CheckOutInfo from "./CheckOutInfo/CheckOutInfo";
import "./CheckOutPage.css";
import CommentSidebar from "./CommentSidebar/CommentSidebar";
import Details from "./Details/Details";
import Payment from "./Payment/Payment";
import Review from "./Review/Review";
import { useTranslation } from "react-i18next";

const STEPS = [
  { id: 1, title: "step_1_title", subtitle: "step_1_subtitle" },
  { id: 2, title: "step_2_title", subtitle: "step_2_subtitle" },
  { id: 3, title: "step_3_title", subtitle: "step_3_subtitle" },
  { id: 4, title: "step_4_title", subtitle: "step_4_subtitle" },
];
const CheckOutPage = () => {
  const { t } = useTranslation();
  const totalAmount = useCartStore((state) => state.totalAmount);

  const TotalAmount = `$${totalAmount.toFixed(2)}`;

  const currentStep = useCheckoutStore((state) => state.currentStep);
  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return <CheckOutInfo />;
      case 2:
        return <Details />;
      case 3:
        return <Payment />;
      case 4:
        return <Review />;
      default:
        return <div>{t("error")}</div>;
    }
  };
  return (
    <div>
      {currentStep <= 4 && (
        <div className="checkout-stepper">
          {STEPS.map((step) => (
            <div
              key={step.id}
              className={`step-item ${
                step.id === currentStep ? "active" : ""
              } ${step.id < currentStep ? "completed" : ""}`}
            >
              <span className="step-number">{step.id}</span>
              <div className="step-label">
                <span className="step-title">{t(step.title)}</span>
                <span className="step-subtitle">{t(step.subtitle)}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      <div
        className={`checkout-content-grid ${
          currentStep > 4 ? "full-width" : ""
        }`}
      >
        <div className="step-form-panel">{renderStepContent()}</div>

        {currentStep <= 4 && (
          <div className="cart-summary-sidebar">
            <div className="summary-box">
              <div className="total-box">
                <span className="total-label">{t("total_label")}</span>
                <span className="total-amount">{TotalAmount}</span>
              </div>
            </div>
            <CommentSidebar />
          </div>
        )}
      </div>
    </div>
  );
};

export default CheckOutPage;
