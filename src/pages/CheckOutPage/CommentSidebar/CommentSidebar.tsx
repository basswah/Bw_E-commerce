import { Form, Formik, FormikHelpers } from "formik";
import { useCheckoutStore } from "../../../store/CheckoutStore";
import { AdditionalComments } from "../../../types/Types";
import toast from "react-hot-toast";
import CommentField from "./CommentField/CommentField";
import { CommentSchema } from "../../../schema/CheckOutSchema";
import { useTranslation } from "react-i18next";
import "./CommentSidebar.css";

const CommentSidebar = () => {
  const { t } = useTranslation();
  const comments = useCheckoutStore((state) => state.comments);
  const setComments = useCheckoutStore((state) => state.setComments);

  const initialValues: AdditionalComments = comments;

  const handleSubmit = (
    values: AdditionalComments,
    { setSubmitting }: FormikHelpers<AdditionalComments>
  ) => {
    setSubmitting(true);
    setComments(values);
    setTimeout(() => {
      toast.success(t("comments_saved"));
      setSubmitting(false);
    }, 300);
  };
  return (
    <div className="comments-sidebar-container">
      <h3 className="comments-header">{t("additional_comments_ar")}</h3>

      <Formik
        initialValues={initialValues}
        validationSchema={CommentSchema}
        onSubmit={handleSubmit}
      >
        {(formikProps) => (
          <Form className="comments-form">
            <CommentField
              name="comment1"
              label={t("comment_1_ar")}
              placeholder={t("comment_1_placeholder")}
              formik={formikProps}
            />

            <CommentField
              name="comment2"
              label={t("comment_2_ar")}
              placeholder={t("comment_2_placeholder")}
              formik={formikProps}
            />

            <CommentField
              name="comment3"
              label={t("comment_3_ar")}
              placeholder={t("comment_3_placeholder")}
              formik={formikProps}
            />

            <button
              type="submit"
              disabled={formikProps.isSubmitting}
              className="update-comments-button"
            >
              {formikProps.isSubmitting ? t("saving") : t("update_comments_ar")}
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default CommentSidebar;
