import ResponseBuilder from "@/utils/response-builder";
import { AxiosInstance } from "../axios.config";

export default async function getUserPackages(
  page = 1,
  limit = 10,
  search = ""
) {
  try {
    const result = await AxiosInstance.get(
      `/package/my?page=${page}&limit=${limit}&search=${search}`
    );
    return result.data;
  } catch (err) {
    console.error("Get packages error:", err);
    return ResponseBuilder.error().build();
  }
}
