import { ErrorMessage, Field, Form, Formik, FormikHelpers } from "formik";
import { useCheckoutStore } from "../../../../store/CheckoutStore";
import { PayPalSchema } from "../../../../schema/PaymentSchema";
import {
  PaymentMethodType,
  payPal as PayPalDetailsType,
} from "../../../../types/Types";
import { useTranslation } from "react-i18next";
import "./PayPal.css";

interface PayPalProps {
  selectedMethod: PaymentMethodType;
}

const PayPal = ({ selectedMethod }: PayPalProps) => {
  const { t } = useTranslation();
  const initialPayPalValues: PayPalDetailsType = {
    email: "",
    password: "",
  };

  const setPaymentMethod = useCheckoutStore((state) => state.setPaymentMethod);
  const setPaymentDetails = useCheckoutStore(
    (state) => state.setPaymentDetails
  );

  const handlePayPalSubmission = (
    values: PayPalDetailsType,
    { setSubmitting }: FormikHelpers<PayPalDetailsType>
  ) => {
    setSubmitting(true);
    setTimeout(() => {
      setPaymentMethod(selectedMethod);
      setPaymentDetails(values);
      setSubmitting(false);
    }, 1000);
  };

  return (
    <div className="paypal-form-area">
      <Formik
        initialValues={initialPayPalValues}
        validationSchema={PayPalSchema}
        onSubmit={handlePayPalSubmission}
      >
        {({ isSubmitting, errors, touched }) => (
          <Form className="paypal-login-form">
            <div className="form-group">
              <label htmlFor="email">{t("paypal_email_ar")}</label>
              <Field
                name="email"
                type="email"
                placeholder="example@paypal.com"
                className={errors.email && touched.email ? "input-error" : ""}
              />
              <ErrorMessage
                name="email"
                component="div"
                className="error-message"
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">{t("password_ar")}</label>
              <Field
                name="password"
                type="password"
                placeholder="********"
                className={
                  errors.password && touched.password ? "input-error" : ""
                }
              />
              <ErrorMessage
                name="password"
                component="div"
                className="error-message"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="next-step-button paypal-submit"
            >
              {isSubmitting ? t("logging_in") : t("login_and_review")}
            </button>

            <p className="forgot-password-link">
              <a
                href="https://www.paypal.com/signin/forgot?flow=password"
                target="_blank"
                rel="noopener noreferrer"
              >
                {t("forgot_password_ar")}
              </a>
            </p>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default PayPal;
