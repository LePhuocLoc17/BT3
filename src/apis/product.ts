import axiosClient from "../untils/axoisClient";

export const productApi = {
  getAllProduct: async (params: Record<string, any> = {}) => {
    const response = await axiosClient.get("/product", { params: params });
    return response.data;
  },
  getProductById: async (productId: string | number) => {
    const response = await axiosClient.get(`/product/${productId}`);
    return response.data;
  },
};
