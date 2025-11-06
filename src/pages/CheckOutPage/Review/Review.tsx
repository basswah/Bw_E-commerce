import { useCheckoutStore } from "../../../store/CheckoutStore";
import { useCompleteOrderMock } from "../../../Hooks/useCompleteOrderMock";
import { useTranslation } from "react-i18next";
import "./Review.css";

const StepReview: React.FC = () => {
  const { t } = useTranslation();
  const { shippingDetails, paymentMethod, comments, setStep } =
    useCheckoutStore();

  const { handleCheckout, isCheckingOut, isError } = useCompleteOrderMock();

  const formatPaymentMethod = (method: string | null) => {
    switch (method) {
      case "credit_card":
        return t("credit_debit_card_ar");
      case "paypal":
        return t("paypal_ar");
      case "cash_on_delivery":
        return t("cash_on_delivery_ar");
      default:
        return t("not_specified");
    }
  };

  return (
    <div className="step-content">
      <h2 className="step-header">{t("order_review_title")}</h2>

      {isError && (
        <div className="error-message-global review-error">
          {t("order_failed")}
        </div>
      )}

      <div className="review-section">
        <h3>{t("shipping_summary")}</h3>
        {!shippingDetails ? (
          <p className="missing-data">
            {t("please_return_to")}{" "}
            <span onClick={() => setStep(2)} className="nav-link">
              {t("details_stage")}
            </span>{" "}
            {t("to_enter_address")}
          </p>
        ) : (
          <div className="details-summary">
            <p>
              <strong>{t("name_label")}</strong> {shippingDetails.firstName}{" "}
              {shippingDetails.lastName}
            </p>
            <p>
              <strong>{t("email_label")}</strong> {shippingDetails.email}
            </p>
            <p>
              <strong>{t("address_label")}</strong> {shippingDetails.address},{" "}
              {shippingDetails.city}, {shippingDetails.zipCode}
            </p>
            <p>
              <strong>{t("phone_label")}</strong> {shippingDetails.phone}
            </p>
          </div>
        )}
      </div>

      <div className="review-section">
        <h3>{t("payment_method_title")}</h3>
        <p className="payment-method-summary">
          <strong>{t("selected_method_label")}</strong>{" "}
          {formatPaymentMethod(paymentMethod)}
          {paymentMethod === "credit_card" && (
            <span className="payment-note"> {t("pre_verified")}</span>
          )}
        </p>
      </div>

      <div className="review-section comments-review">
        <h3>{t("comments_notes_title")}</h3>
        <p className="comment-text">
          {comments.comment1 || comments.comment2 || comments.comment3 ? (
            <>
              {comments.comment1 && <span>• {comments.comment1}</span>}
              <br />
              {comments.comment2 && <span>• {comments.comment2}</span>}
              <br />
              {comments.comment3 && <span>• {comments.comment3}</span>}
            </>
          ) : (
            <span className="text-muted">
              {t("no_additional_comments_entered")}
            </span>
          )}
        </p>
      </div>

      <div className="form-navigation final-checkout-nav">
        <button
          type="button"
          onClick={() => setStep(3)}
          className="back-button"
        >
          {t("back_to_payment")}
        </button>
        <button
          onClick={handleCheckout}
          disabled={isCheckingOut || !shippingDetails || !paymentMethod}
          className="next-step-button final-checkout-button"
        >
          {isCheckingOut ? t("processing_payment") : t("checkout_button")}
        </button>
      </div>
    </div>
  );
};

export default StepReview;
