import * as Yup from "yup";

export const CreditCardSchema = Yup.object().shape({
  cardNumber: Yup.string()
    .matches(/^[0-9]{16}$/, "رقم البطاقة غير صحيح (16 رقم)")
    .required("رقم البطاقة مطلوب"),
  cardHolder: Yup.string().required("اسم حامل البطاقة مطلوب"),
  expiryDate: Yup.string()
    .matches(/^(0[1-9]|1[0-2])\/\d{2}$/, "صيغة التاريخ غير صحيحة (MM/YY)")
    .required("تاريخ الانتهاء مطلوب"),
  cvv: Yup.string()
    .matches(/^[0-9]{3,4}$/, "CVV غير صحيح")
    .required("CVV مطلوب"),
});

export const PayPalSchema = Yup.object().shape({
  email: Yup.string()
    .email("صيغة البريد الإلكتروني غير صحيحة")
    .required("البريد الإلكتروني لحساب PayPal مطلوب"),
  password: Yup.string()
    .min(6, "كلمة المرور قصيرة جداً")
    .required("كلمة المرور مطلوبة"),
});
