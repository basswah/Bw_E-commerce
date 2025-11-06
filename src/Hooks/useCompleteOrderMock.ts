import { useNavigate } from "react-router-dom";
import { useCheckoutStore } from "../store/CheckoutStore";
import useCartStore from "../store/CartStore";

export const useCompleteOrderMock = () => {
  const { shippingDetails, paymentMethod, comments, resetCheckout, setStep } =
    useCheckoutStore();
  const resetCart = useCartStore((state) => state.resetCart);
  const items = useCartStore((state) => state.items);
  const navigate = useNavigate();
  const handleCheckout = () => {
    if (!shippingDetails || !paymentMethod) {
      console.error(
        " [CHECKOUT ERROR]: لا يمكن إكمال الطلب. تفاصيل الشحن أو الدفع مفقودة."
      );
      alert("لا يمكن إكمال الطلب. يرجى مراجعة تفاصيل الشحن وطريقة الدفع.");
      return;
    }

    const finalPayload = {
      orderId: `ORD-${Date.now()}`,
      status: "Success (Mocked)",
      date: new Date().toISOString(),
      shipping: shippingDetails,
      paymentMethod: paymentMethod,
      comments: comments,
      items: items,
    };

    console.log("=============================================");
    console.log(
      " [FINAL CHECKOUT SUBMIT]: إرسال الطلب النهائي بنجاح (Mocked API)"
    );
    console.log("   Payload:", finalPayload);
    console.log("=============================================");

    setStep(1);
    resetCheckout();
    navigate("/");
    resetCart();
  };

  return {
    handleCheckout,
    isCheckingOut: false,
    isError: false,
  };
};
