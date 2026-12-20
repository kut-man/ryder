import {
  createContext,
  useContext,
  type Dispatch,
  type SetStateAction,
} from "react";
import type { Product } from "@/types/product";

export interface StoreContextValue {
  products: Product[];
  refetchProducts: () => Promise<void>;
  setNotifyCart: Dispatch<SetStateAction<number>>;
  getCartProductsQuantity: () => Promise<void>;
  isAdmin: boolean;
}

export const StoreContext = createContext<StoreContextValue | null>(null);

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used within StoreContext.Provider");
  }
  return ctx;
}
