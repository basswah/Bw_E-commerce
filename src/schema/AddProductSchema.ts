import * as Yup from "yup";
export const NewProductSchema = Yup.object().shape({
  name: Yup.string()
    .min(3, "يجب أن يكون الاسم 3 أحرف على الأقل")
    .max(100, "الاسم طويل جداً")
    .required("اسم المنتج مطلوب"),
  price: Yup.number()
    .min(0.01, "يجب أن يكون السعر أكبر من صفر")
    .required("السعر مطلوب"),

  brand: Yup.string()
    .min(2, "العلامة التجارية قصيرة")
    .required("العلامة التجارية مطلوبة"),
  prevPrice: Yup.number().min(0).nullable(),
  img: Yup.string()
    .url("يجب أن يكون رابط صورة صالحاً")
    .required("رابط الصورة مطلوب"),
});
