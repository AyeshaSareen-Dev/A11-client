import ResponseBuilder from "@/utils/response-builder";
import { AxiosInstance } from "../axios.config";
import { UpdatePackageSchema } from "@/schema/package.schema";
import z from "zod";

/**
 * @param {string} id
 * @param {z.infer<typeof UpdatePackageSchema>} data
 */
export default async function updatePackage(id, data) {
  try {
    const result = await AxiosInstance.patch(`/package/${id}`, data);
    return result.data;
  } catch (err) {
    console.error("Update package error:", err);
    return ResponseBuilder.error().build();
  }
}
