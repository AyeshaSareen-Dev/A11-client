import ResponseBuilder from "@/utils/response-builder";
import { AxiosInstance } from "../axios.config";
import { CreatePackageSchema } from "@/schema/package.schema";
import z from "zod";

/**
 * @param {z.infer<typeof CreatePackageSchema>} data
 */
export default async function createPackage(data) {
  try {
    const result = await AxiosInstance.post(`/package`, data);
    return result.data;
  } catch (err) {
    console.error("Create package error:", err);
    return ResponseBuilder.error().build();
  }
}
