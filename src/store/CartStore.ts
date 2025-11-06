import { create } from "zustand";
import { CartState, Product_Item } from "../types/Types";

// دالة تحميل الحالة من Local Storage (كما هي)
const loadStateFromLocalStorage = (): {
  items: Product_Item[];
  totalAmount: number;
} => {
  try {
    const storedItems = localStorage.getItem("cartItems");
    const items: Product_Item[] = storedItems ? JSON.parse(storedItems) : [];
    const recalculatedTotalAmount = items.reduce(
      (sum, item) => sum + item.price * item.amount,
      0
    );
    return { items, totalAmount: recalculatedTotalAmount };
  } catch (error) {
    console.error("Failed to load cart state from localStorage:", error);
    return { items: [], totalAmount: 0 };
  }
};

const useCartStore = create<CartState>((set) => ({
  ...loadStateFromLocalStorage(),

  addItem: (item) =>
    set((state) => {
      // ... (منطق addItem) ...
      const existingItemIndex = state.items.findIndex((i) => i.id === item.id);
      let updatedItems = [...state.items];

      if (existingItemIndex !== -1) {
        const existingItem = updatedItems[existingItemIndex];
        updatedItems[existingItemIndex] = {
          ...existingItem,
          amount: existingItem.amount + item.amount,
        };
      } else {
        updatedItems.push(item);
      }

      const newTotalAmount = updatedItems.reduce(
        (sum, cartItem) => sum + cartItem.price * cartItem.amount,
        0
      );
      localStorage.setItem("cartItems", JSON.stringify(updatedItems));
      localStorage.setItem("cartTotalAmount", newTotalAmount.toString());
      return { items: updatedItems, totalAmount: newTotalAmount };
    }),

  removeItem: (id) =>
    set((state) => {
      // ... (منطق removeItem) ...
      const existingItemIndex = state.items.findIndex((i) => i.id === id);
      if (existingItemIndex === -1) return state;

      const existingItem = state.items[existingItemIndex];
      let updatedItems = [...state.items];

      if (existingItem.amount === 1) {
        updatedItems = updatedItems.filter((item) => item.id !== id);
      } else {
        updatedItems[existingItemIndex] = {
          ...existingItem,
          amount: existingItem.amount - 1,
        };
      }

      const newTotalAmount = updatedItems.reduce(
        (sum, cartItem) => sum + cartItem.price * cartItem.amount,
        0
      );
      localStorage.setItem("cartItems", JSON.stringify(updatedItems));
      localStorage.setItem("cartTotalAmount", newTotalAmount.toString());
      return { items: updatedItems, totalAmount: newTotalAmount };
    }),

  deletItem: (id) =>
    set((state) => {
      // ... (منطق deletItem) ...
      const existingItemIndex = state.items.findIndex((i) => i.id === id);
      if (existingItemIndex === -1) return state;

      const updatedItems = state.items.filter((item) => item.id !== id);
      const newTotalAmount = updatedItems.reduce(
        (sum, cartItem) => sum + cartItem.price * cartItem.amount,
        0
      );
      localStorage.setItem("cartItems", JSON.stringify(updatedItems));
      localStorage.setItem("cartTotalAmount", newTotalAmount.toString());
      return { items: updatedItems, totalAmount: newTotalAmount };
    }),

  setCartState: (newState) => set(newState), // 🚀 التابع المُنقح لتفريغ سلة التسوق

  resetCart: () =>
    set(() => {
      // 1. مسح البيانات من localStorage
      localStorage.removeItem("cartItems");
      localStorage.removeItem("cartTotalAmount"); // 2. تعيين الحالة الداخلية لـ Zustand إلى القيم الافتراضية

      return {
        items: [],
        totalAmount: 0,
      };
    }),
}));

export default useCartStore;
