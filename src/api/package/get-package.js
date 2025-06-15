import ResponseBuilder from "@/utils/response-builder";
import { AxiosInstance } from "../axios.config";

/**
 * @param {string} id
 */
export default async function getPackage(id) {
  try {
    const result = await AxiosInstance.get(`/package/${id}`);
    return result.data;
  } catch (err) {
    console.error("Get package error:", err);
    return ResponseBuilder.error().build();
  }
}
