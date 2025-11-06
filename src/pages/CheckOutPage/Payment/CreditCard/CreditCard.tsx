import { ErrorMessage, Field, Form, Formik } from "formik";
import { useCheckoutStore } from "../../../../store/CheckoutStore";
import { CreditCardSchema } from "../../../../schema/PaymentSchema";
import { PaymentMethodType } from "../../../../types/Types";
import { useTranslation } from "react-i18next";
import "./CreditCard.css";

interface CreditCardProps {
  selectedMethod: PaymentMethodType;
}

const CreditCard = ({ selectedMethod }: CreditCardProps) => {
  const { t } = useTranslation();
  const initialCardValues = {
    cardNumber: "",
    cardHolder: "",
    expiryDate: "",
    cvv: "",
  };
  const setPaymentMethod = useCheckoutStore((state) => state.setPaymentMethod);
  const setPaymentDetails = useCheckoutStore(
    (state) => state.setPaymentDetails
  );

  const handleCardSubmission = (values: any, { setSubmitting }: any) => {
    setSubmitting(true);
    setPaymentMethod(selectedMethod);
    setPaymentDetails(values);
    setSubmitting(false);
  };
  return (
    <div className="card-form-area">
      <Formik
        initialValues={initialCardValues}
        validationSchema={CreditCardSchema}
        onSubmit={handleCardSubmission}
      >
        {({ isSubmitting }) => (
          <Form className="credit-card-form">
            <div className="form-group">
              <label htmlFor="cardNumber">{t("card_number_ar")}</label>
              <Field
                name="cardNumber"
                type="text"
                placeholder="XXXX XXXX XXXX XXXX"
              />
              <ErrorMessage
                name="cardNumber"
                component="div"
                className="error-message"
              />
            </div>
            <div className="form-group">
              <label htmlFor="cardHolder">{t("card_holder_name_ar")}</label>
              <Field name="cardHolder" type="text" />
              <ErrorMessage
                name="cardHolder"
                component="div"
                className="error-message"
              />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="expiryDate">{t("expiry_date_ar")}</label>
                <Field name="expiryDate" type="text" placeholder="01/25" />
                <ErrorMessage
                  name="expiryDate"
                  component="div"
                  className="error-message"
                />
              </div>
              <div className="form-group">
                <label htmlFor="cvv">{t("cvv_ar")}</label>
                <Field name="cvv" type="text" placeholder="***" />
                <ErrorMessage
                  name="cvv"
                  component="div"
                  className="error-message"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="next-step-button card-submit"
            >
              {isSubmitting ? t("verifying") : t("review_and_pay_card")}
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default CreditCard;
