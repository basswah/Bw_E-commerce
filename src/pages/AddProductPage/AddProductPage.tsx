import { ErrorMessage, Field, Form, Formik, FormikHelpers } from "formik";
import { useNavigate } from "react-router-dom";
import "./AddProudect.css";
import { product } from "../../types/Types";
import { useAddProduct } from "../../Hooks/useAddProudect";
import { NewProductSchema } from "../../schema/AddProductSchema";
import { useTranslation } from "react-i18next";

const AddProductPage = () => {
  const { t } = useTranslation();
  const initialValues: product = {
    name: "",
    price: 0,
    brand: "",
    prevPrice: 0,
    img: "",
  };

  const navigate = useNavigate();
  const { AddNewProduct, isLoading, isError } = useAddProduct();

  const handleSubmit = (
    values: product,
    { resetForm }: FormikHelpers<product>
  ) => {
    AddNewProduct(values);
    resetForm();
    navigate("/");
  };

  return (
    <div className="new-product-page-container">
      <h2 className="page-title">{t("add_new_product")}</h2>

      {isLoading && <div className="loading-message">{t("adding_product")}</div>}
      {isError && (
        <div className="error-message-global">
          {t("submission_error")}
        </div>
      )}

      <Formik
        initialValues={initialValues}
        validationSchema={NewProductSchema}
        onSubmit={handleSubmit}
      >
        {({ errors, touched }) => (
          <Form className="product-form">
            <div className="form-group">
              <label htmlFor="name">{t("product_name")}</label>
              <Field
                name="name"
                type="text"
                placeholder={t("enter_product_name")}
                className={errors.name && touched.name ? "input-error" : ""}
              />
              <ErrorMessage
                name="name"
                component="div"
                className="error-message"
              />
            </div>

            <div className="form-group">
              <label htmlFor="price">{t("price_local_currency")}</label>
              <Field
                name="price"
                type="number"
                placeholder="0.00"
                className={errors.price && touched.price ? "input-error" : ""}
              />
              <ErrorMessage
                name="price"
                component="div"
                className="error-message"
              />
            </div>

            <div className="form-group">
              <label htmlFor="brand">{t("brand")}</label>
              <Field
                name="brand"
                type="text"
                placeholder={t("enter_brand_name")}
              />
              <ErrorMessage
                name="brand"
                component="div"
                className="error-message"
              />
            </div>

            <div className="form-group">
              <label htmlFor="prevPrice">{t("previous_price")}</label>
              <Field
                name="prevPrice"
                type="number"
                placeholder="0.00"
                min="0"
              />
              <ErrorMessage
                name="prevPrice"
                component="div"
                className="error-message"
              />
            </div>

            <div className="form-group">
              <label htmlFor="img">{t("image_url")}</label>
              <Field
                name="img"
                type="text"
                placeholder={t("image_url_placeholder")}
                className={errors.img && touched.img ? "input-error" : ""}
              />
              <ErrorMessage
                name="img"
                component="div"
                className="error-message"
              />
            </div>
            <button type="submit" disabled={isLoading}>
              {isLoading ? t("adding") : t("add_product")}
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default AddProductPage;
