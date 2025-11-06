import { Field, Form, Formik } from "formik";
import "./LogInforms.css";
import { useLocation, useNavigate } from "react-router-dom";
import { FormikHelpers } from "formik";
import { initialValues, LogInFormsSchema } from "./form-utils";
import { useTranslation } from "react-i18next";
import { useAuthStore } from "../../../store/Store";
import { LoginState } from "../../../types/Types";
import { LoginUser } from "../../../api/auth";

const LogInForms = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const location = useLocation();

  const from = (location.state as { from: string })?.from || "/";

  const setLogin = useAuthStore((state) => state.setLogin);

  const onSubmit = async (
    values: LoginState,
    helpers: FormikHelpers<LoginState>
  ) => {
    const { setSubmitting, setStatus } = helpers;
    setStatus(null);
    try {
      const res = await LoginUser({
        email: values.email,
        password: values.password,
      });
      setLogin(res.email, res.token);
      navigate(from, { replace: true });
    } catch (err: unknown) {
      const getMessage = (e: unknown) => {
        if (typeof e === "object" && e !== null) {
          const anyErr = e as any;
          return (
            anyErr?.response?.data?.message ||
            anyErr?.message ||
            t("something_went_wrong")
          );
        }
        if (typeof e === "string") return e;
        return t("something_went_wrong");
      };
      setStatus(getMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Formik
        initialValues={initialValues}
        validationSchema={LogInFormsSchema}
        onSubmit={onSubmit}
      >
        {({ touched, errors }) => (
          <Form className="LogInForms">
            <h4>{t("email")}</h4>
            <Field
              type="email"
              name="email"
              placeholder={t("email")}
              className={touched.email && errors.email ? "error-form" : ""}
            />
            {touched.email && <p>{errors.email}</p>}
            <h4>{t("password")}</h4>
            <Field
              type="password"
              name="password"
              placeholder={t("password")}
              className={
                touched.password && errors.password ? "error-form" : ""
              }
            />
            {touched.password && <p>{errors.password}</p>}
            <button type="submit">{t("sign_in")}</button>
          </Form>
        )}
      </Formik>
    </>
  );
};

export default LogInForms;
