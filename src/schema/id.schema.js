import { z } from "zod";

export const IDSchema = z.object({
    id: z.string()
})