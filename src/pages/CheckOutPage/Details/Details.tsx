import { ErrorMessage, Field, Form, Formik, FormikHelpers } from "formik";
import { useCheckoutStore } from "../../../store/CheckoutStore";
import { ShippingDetails } from "../../../types/Types";
import { DetailsSchema } from "../../../schema/CheckOutSchema";
import { useTranslation } from "react-i18next";
import "./Details.css";

const StepDetails = () => {
  const { t } = useTranslation();
  const setShippingDetails = useCheckoutStore(
    (state) => state.setShippingDetails
  );
  const currentDetails = useCheckoutStore((state) => state.shippingDetails);
  const setStep = useCheckoutStore((state) => state.setStep);

  const initialValues: ShippingDetails = {
    firstName: currentDetails?.firstName || "",
    lastName: currentDetails?.lastName || "",
    email: currentDetails?.email || "",
    phone: currentDetails?.phone || "",
    address: currentDetails?.address || "",
    city: currentDetails?.city || "",
    zipCode: currentDetails?.zipCode || "",
  };

  const handleSubmit = (
    values: ShippingDetails,
    { setSubmitting }: FormikHelpers<ShippingDetails>
  ) => {
    setSubmitting(true);

    setShippingDetails(values);
    setSubmitting(false);
  };

  return (
    <div className="step-content">
      <h2 className="step-header">{t("shipping_billing_details")}</h2>
      <Formik
        initialValues={initialValues}
        validationSchema={DetailsSchema}
        onSubmit={handleSubmit}
      >
        {({ isSubmitting, errors, touched }) => (
          <Form className="details-form">
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="firstName">{t("first_name")}</label>
                <Field
                  name="firstName"
                  type="text"
                  className={
                    errors.firstName && touched.firstName ? "input-error" : ""
                  }
                />
                <ErrorMessage
                  name="firstName"
                  component="div"
                  className="error-message"
                />
              </div>
              <div className="form-group">
                <label htmlFor="lastName">{t("last_name")}</label>
                <Field
                  name="lastName"
                  type="text"
                  className={
                    errors.lastName && touched.lastName ? "input-error" : ""
                  }
                />
                <ErrorMessage
                  name="lastName"
                  component="div"
                  className="error-message"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="email">{t("email_address")}</label>
                <Field
                  name="email"
                  type="email"
                  className={errors.email && touched.email ? "input-error" : ""}
                />
                <ErrorMessage
                  name="email"
                  component="div"
                  className="error-message"
                />
              </div>
              <div className="form-group">
                <label htmlFor="phone">{t("phone_number")}</label>
                <Field
                  name="phone"
                  type="tel"
                  className={errors.phone && touched.phone ? "input-error" : ""}
                />
                <ErrorMessage
                  name="phone"
                  component="div"
                  className="error-message"
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="address">{t("address")}</label>
              <Field
                name="address"
                type="text"
                className={
                  errors.address && touched.address ? "input-error" : ""
                }
              />
              <ErrorMessage
                name="address"
                component="div"
                className="error-message"
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="city">{t("city")}</label>
                <Field
                  name="city"
                  type="text"
                  className={errors.city && touched.city ? "input-error" : ""}
                />
                <ErrorMessage
                  name="city"
                  component="div"
                  className="error-message"
                />
              </div>
              <div className="form-group">
                <label htmlFor="zipCode">{t("zip_code")}</label>
                <Field
                  name="zipCode"
                  type="text"
                  className={
                    errors.zipCode && touched.zipCode ? "input-error" : ""
                  }
                />
                <ErrorMessage
                  name="zipCode"
                  component="div"
                  className="error-message"
                />
              </div>
            </div>

            <div className="form-navigation">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="back-button"
              >
                {t("back_to_cart")}
              </button>
              <button disabled={isSubmitting} className="next-step-button">
                {isSubmitting ? t("loading_details") : t("continue_to_payment")}
              </button>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default StepDetails;
