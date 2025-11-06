import { ErrorMessage, Field } from "formik";
import { CommentFieldProps } from "../../../../types/Types";
import { CommentMaxLength } from "../../../../enum/theme";
import { useTranslation } from "react-i18next";

const CommentField = ({
  name,
  label,
  placeholder,
  formik,
}: CommentFieldProps) => {
  const { t } = useTranslation();
  const currentValue = formik.values[name] || "";
  const charCount = currentValue.length;
  const remainingChars = CommentMaxLength.MAX_LENGTH - charCount;
  return (
    <div className="form-group comment-group">
      <label htmlFor={name}>{label}</label>
      <Field
        name={name}
        as="textarea"
        rows={3}
        placeholder={placeholder}
        className={
          formik.errors[name] && formik.touched[name] ? "input-error" : ""
        }
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
      />

      <div className={`char-counter ${remainingChars < 10 ? "low-chars" : ""}`}>
        {remainingChars} {t("characters_remaining")}
      </div>
      <ErrorMessage name={name} component="div" className="error-message" />
    </div>
  );
};

export default CommentField;
