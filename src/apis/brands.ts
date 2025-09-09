import axiosClient from "../untils/axoisClient";

export const brandApis = {
  getAllBrands: async () => {
    const response = await axiosClient.get("/brand");
    return response.data;
  },
};
