import { product, Product_Item } from "../types/Types";
import { api } from "./api";

export const getProducts = async () => {
  const res = await api.get("/products");
  return res.data;
};

export const getProductById = async (id: string): Promise<Product_Item> => {
  const res = await api.get(`/products/${id}`);
  return res.data;
};

export const addProduct = async ({
  name,
  price,
  prevPrice,
  img,
  brand,
}: product) => {
  const res = await api.post("/products", {
    name,
    price,
    prevPrice,
    img,
    brand,
  });
  return res.data;
};
