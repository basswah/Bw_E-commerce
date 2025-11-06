import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addProduct } from "../api/porduct";
import { product } from "../types/Types";
import toast from "react-hot-toast";

export const useAddProduct = () => {
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: addProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      toast.success("✅ تم إضافة المنتج بنجاح وتحديث القائمة!");
    },
    onError: () => {
      toast.error("حدث خطأ أثناء إضافة المنتج. حاول مرة أخرى.");
    },
  });

  const AddNewProduct = (values: product) => {
    mutation.mutate(values);
  };
  return {
    AddNewProduct,
    isLoading: mutation.isPending,
    isError: mutation.isError,
  };
};
