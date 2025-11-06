import { useQuery } from "@tanstack/react-query";
import { Product_Item } from "../types/Types";

import { getProducts } from "../api/porduct";

export const useProducts = () => {
  const {
    data: products = [],
    isLoading,
    error,
  } = useQuery<Product_Item[], Error>({
    queryKey: ["products"],
    queryFn: getProducts,
    staleTime: 1000 * 60 * 5, // cache for 5m
  });
  return { products, isLoading, error };
};
