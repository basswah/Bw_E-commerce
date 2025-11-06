import { create } from "zustand";
import { Product_Item } from "../types/Types";
import { persist, createJSONStorage } from "zustand/middleware";
import type {
  AuthState,
  itemsInPageStore,
  LanguageStore,
  ModeStore,
  PagesStore,
  ShowCartStore,
  showItemHandler,
  ViewItemsHandler,
} from "../types/Types";

const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      email: null,
      token: null,
      isLoggedIn: false,
      setLogin: (email, token) =>
        set(() => ({ email, token, isLoggedIn: true })),
      logout: () =>
        set(() => ({ email: null, token: null, isLoggedIn: false })),
    }),
    { name: "auth-storage", storage: createJSONStorage(() => localStorage) }
  )
);

const loadStateFromLocalStorage = (): {
  item: Product_Item[];
} => {
  try {
    const storedItems = localStorage.getItem("itemHandler");
    const item: Product_Item[] = storedItems ? JSON.parse(storedItems) : [];
    return { item };
  } catch (error) {
    console.error("Failed to load item state from localStorage:", error);
    return { item: [] };
  }
};

const useLanguageStore = create<LanguageStore>((set) => ({
  language: "en",
  setLanguage: (lang) => set({ language: lang }),
}));

const useModeHandler = create<ModeStore>((set) => ({
  mode: "light",
  setMode: (mode) => set({ mode: mode }),
}));
const useViewItemsHandler = create<ViewItemsHandler>((set) => ({
  viewHandler: "grid-view",
  setViewHandler: (view) => set({ viewHandler: view }),
}));
const usePagesStore = create<PagesStore>((set) => ({
  page: 1,
  setPage: (page) => set({ page: page }),
}));
const useItemsInPage = create<itemsInPageStore>((set) => ({
  itemsInPage: 5,
  setItemsInPage: (items) => set({ itemsInPage: items }),
}));
const useShowCart = create<ShowCartStore>((set) => ({
  showCart: false,
  setShowCart: (show) => set({ showCart: show }),
}));

const useShowItemHandler = create<showItemHandler>((set) => ({
  ...loadStateFromLocalStorage(),
  setShowItem: (newState) => {
    return set(newState);
  },
}));

export {
  useLanguageStore,
  useModeHandler,
  useViewItemsHandler,
  usePagesStore,
  useItemsInPage,
  useShowCart,
  useShowItemHandler,
  useAuthStore,
};
