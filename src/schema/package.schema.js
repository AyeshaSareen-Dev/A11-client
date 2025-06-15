import { z } from "zod";

export const CreatePackageSchema = z.object({
    name: z.string().min(3, 'Name must be at least 3 characters').max(128, 'Name must be at most 128 characters'),
    image: z.string().url().optional(),
    duration: z.string(),
    departure_location: z.string(),
    destination: z.string(),
    price: z.coerce.number(),
    departure_date: z.string(),
    description: z.string().optional(),
    contact_number: z.string().optional(),
    guide_name: z.string(),
    guide_email: z.string(),
    guide_photo: z.string()
})

export const UpdatePackageSchema = CreatePackageSchema.omit({
    guide_email: true,
    guide_name: true,
    guide_photo: true,
}).partial()