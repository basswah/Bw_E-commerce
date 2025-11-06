import * as Yup from "yup";
import { CommentMaxLength } from "../enum/theme";

export const DetailsSchema = Yup.object().shape({
  firstName: Yup.string().required("الاسم الأول مطلوب"),
  lastName: Yup.string().required("الاسم الأخير مطلوب"),
  email: Yup.string()
    .email("صيغة البريد غير صحيحة")
    .required("البريد الإلكتروني مطلوب"),
  phone: Yup.string().required("رقم الهاتف مطلوب").min(8, "الرقم قصير جداً"),
  address: Yup.string().required("العنوان مطلوب"),
  city: Yup.string().required("المدينة مطلوبة"),
  zipCode: Yup.string().required("الرمز البريدي مطلوب"),
});

export const CommentSchema = Yup.object().shape({
  comment1: Yup.string().max(
    CommentMaxLength.MAX_LENGTH,
    `الحد الأقصى ${CommentMaxLength.MAX_LENGTH} حرف`
  ),
  comment2: Yup.string().max(
    CommentMaxLength.MAX_LENGTH,
    `الحد الأقصى ${CommentMaxLength.MAX_LENGTH} حرف`
  ),
  comment3: Yup.string().max(
    CommentMaxLength.MAX_LENGTH,
    `الحد الأقصى ${CommentMaxLength.MAX_LENGTH} حرف`
  ),
});
