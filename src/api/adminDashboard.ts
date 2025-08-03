import axiosInstance from "@/utils/axiosInstance";

export const getAllProducts = async () => {
  const res = await axiosInstance.get("/products");
  return res.data;
};

export const getProductById = async (id: number) => {
  const res = await axiosInstance.get(`/products/${id}`);
  return res.data;
};

export const createProduct = async (productData) => {
  const res = await axiosInstance.post("/products", productData);
  return res.data;
};

export const updateProduct = async (id, updateData) => {
  const res = await axiosInstance.patch(`/products/${id}`, updateData);
  return res.data;
};

// DELETE: Hapus produk berdasarkan ID
export const deleteProduct = async (id: number) => {
  const res = await axiosInstance.delete(`/products/${id}`);
  return res.data;
};
