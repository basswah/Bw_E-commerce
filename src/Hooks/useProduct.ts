import { useQuery } from "@tanstack/react-query";
import { Product_Item } from "../types/Types";
import { api } from "../api/api";

export const useProduct = (id?: string) => {
  const {
    data: product,
    isLoading,
    error,
  } = useQuery<Product_Item, Error>({
    queryKey: ["products", id],
    queryFn: async () => {
      const res = await api.get(`/products/${id}`);
      return res.data;
    },
    enabled: !!id,
  });
  return { product, isLoading, error };
};
