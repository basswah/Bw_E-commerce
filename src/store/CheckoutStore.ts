import { create } from "zustand";
import { CheckoutState } from "../types/Types";

export const useCheckoutStore = create<CheckoutState>((set) => ({
  currentStep: 1,
  shippingDetails: null,
  paymentMethod: null,
  paymentDetails: null,
  comments: {
    comment1: "",
    comment2: "",
    comment3: "",
  },
  setStep: (step) => set(() => ({ currentStep: step })),
  setShippingDetails: (details) =>
    set({
      shippingDetails: details,
      currentStep: 3,
    }),
  setPaymentMethod: (method) =>
    set({
      paymentMethod: method,
    }),
  setPaymentDetails: (details) =>
    set({
      paymentDetails: {
        creditCard: 'cardNumber' in details ? details : undefined,
        payPal: 'email' in details ? details : undefined,
      },
      currentStep: 4
    }),
  setComments: (c) =>
    set((state) => ({
      comments: { ...state.comments, ...c },
    })),
  resetCheckout: () =>
    set(() => ({
      currentStep: 1,
      shippingDetails: null,
      paymentMethod: null,
      paymentDetails: null,
      comments: {
        comment1: "",
        comment2: "",
        comment3: "",
      },
    })),
}));
