import {
  RiMoneyDollarCircleLine,
  RiPaypalLine,
  RiVisaLine,
} from "react-icons/ri";
import { useCheckoutStore } from "../../../store/CheckoutStore";
import { useState } from "react";
import "./Payment.css";
import { PaymentMethodType } from "../../../types/Types";
import CreditCard from "./CreditCard/CreditCard";
import PayPal from "./PayPal/PayPal";
import { useTranslation } from "react-i18next";

const Payment = () => {
  const { t } = useTranslation();
  const paymentMethod = useCheckoutStore((state) => state.paymentMethod);
  const setStep = useCheckoutStore((state) => state.setStep);
  const setPaymentMethod = useCheckoutStore((state) => state.setPaymentMethod);
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethodType>(
    paymentMethod || "credit_card"
  );

  const cashOnDelivery = () => {
    setPaymentMethod(selectedMethod);
    setStep(4);
  };

  return (
    <div className="step-content">
      <h2 className="step-header">{t("payment_title")}</h2>

      <div className="payment-options-container">
        <div>
          <div
            className={`payment-option ${
              selectedMethod === "credit_card" ? "selected" : ""
            }`}
            onClick={() => setSelectedMethod("credit_card")}
          >
            <RiVisaLine size={24} className="icon" />
            <span>{t("credit_debit_card_ar")}</span>
          </div>
          {selectedMethod === "credit_card" && (
            <CreditCard selectedMethod={selectedMethod} />
          )}
        </div>

        <div>
          <div
            className={`payment-option ${
              selectedMethod === "paypal" ? "selected" : ""
            }`}
            onClick={() => setSelectedMethod("paypal")}
          >
            <RiPaypalLine size={24} className="icon" />
            <span>{t("paypal_ar")}</span>
          </div>
          {selectedMethod === "paypal" && (
            <PayPal selectedMethod={selectedMethod} />
          )}
        </div>

        <div
          className={`payment-option ${
            selectedMethod === "cash_on_delivery" ? "selected" : ""
          }`}
          onClick={() => setSelectedMethod("cash_on_delivery")}
        >
          <RiMoneyDollarCircleLine size={24} className="icon" />
          <span>{t("cash_on_delivery_ar")}</span>
        </div>
      </div>
      {selectedMethod === "cash_on_delivery" && (
        <div className="non-card-navigation">
          <button onClick={cashOnDelivery} className="next-step-button">
            {t("review_and_pay")}
          </button>
        </div>
      )}

      <div className="form-navigation">
        <button
          type="button"
          onClick={() => setStep(2)}
          className="back-button"
        >
          {t("back_to_details")}
        </button>
      </div>
    </div>
  );
};

export default Payment;
