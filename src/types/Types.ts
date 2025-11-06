import { FormikProps } from "formik";

export interface Product_Item {
  id: string;
  name: string;
  price: number;
  prevPrice?: number;
  img: string;
  brand?: string;
  forceGrid?: boolean;
  amount: number;
}
export interface product {
  name: string;
  price: number;
  prevPrice?: number;
  img: string;
  brand?: string;
  forceGrid?: boolean;
  amount?: number;
}

export interface Search_Item {
  id: string | number;
  name: string;
}
export interface item {
  id: string;
  name: string;
  price: number;
  amount: number;
  img: string;
  onAdd: () => void;
  onRemove: () => void;
  deletItem: () => void;
}

export interface CartState {
  items: Product_Item[];
  totalAmount: number;
  addItem: (item: Product_Item) => void;
  removeItem: (id: string) => void;
  deletItem: (id: string) => void;
  setCartState: (newState: {
    items: Product_Item[];
    totalAmount: number;
  }) => void;
  resetCart: () => void;
}

export interface LanguageStore {
  language: string;
  setLanguage: (lang: string) => void;
}

export interface ModeStore {
  mode: string;
  setMode: (mode: string) => void;
}

export interface PagesStore {
  page: number;
  setPage: (mode: number) => void;
}

export interface itemsInPageStore {
  itemsInPage: number;
  setItemsInPage: (mode: number) => void;
}

export interface ViewItemsHandler {
  viewHandler: string;
  setViewHandler: (view: string) => void;
}

export interface ShowCartStore {
  showCart: boolean;
  setShowCart: (show: boolean) => void;
}

export interface showItemHandler {
  item: Product_Item[];
  setShowItem: (newState: { item: Product_Item[] }) => void;
}

export interface AuthState {
  email: string | null;
  token: string | null;
  isLoggedIn: boolean;
  setLogin: (email: string, token: string) => void;
  logout: () => void;
}

export interface LoginState {
  email: string;
  password: string;
}

export type PaymentMethodType = "credit_card" | "paypal" | "cash_on_delivery";

export interface ShippingDetails {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  zipCode: string;
}

export interface CreditCard {
  cardNumber: string;
  cardHolderName: string;
  expirationDate: string;
  cvv: string;
}

export interface payPal {
  email: string;
  password: string;
}

export interface AdditionalComments {
  comment1: string;
  comment2: string;
  comment3: string;
}
export interface PaymentDetails {
  creditCard?: CreditCard;
  payPal?: payPal;
}

export interface CheckoutState {
  currentStep: number;
  shippingDetails: ShippingDetails | null;
  paymentMethod: PaymentMethodType | null;
  comments: AdditionalComments;
  paymentDetails: PaymentDetails | null;

  setStep: (step: number) => void;
  setShippingDetails: (details: ShippingDetails) => void;
  setPaymentMethod: (method: PaymentMethodType) => void;
  setPaymentDetails: (details: CreditCard | payPal) => void;
  setComments: (c: Partial<AdditionalComments>) => void;
  resetCheckout: () => void;
}

export interface CommentFieldProps {
  name: keyof AdditionalComments;
  label: string;
  placeholder: string;
  formik: FormikProps<AdditionalComments>;
}
