import ResponseBuilder from "@/utils/response-builder";
import { AxiosInstance } from "../axios.config";
import { CreatePackageSchema } from "@/schema/package.schema";
import z from "zod";

/**
 * @param {string} id
 */
export default async function deletePackage(id) {
  try {
    const result = await AxiosInstance.delete(`/package/${id}`);
    return result.data;
  } catch (err) {
    console.error("Delete package error:", err);
    return ResponseBuilder.error().build();
  }
}
