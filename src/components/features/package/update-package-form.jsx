import createPackage from "@/api/package/create-package";
import updatePackage from "@/api/package/update-package";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { CreatePackageSchema } from "@/schema/package.schema";
import cn from "@/utils/cn";
import { zodResolver } from "@hookform/resolvers/zod";
import React, { useCallback, useMemo, useTransition } from "react";
import { useForm } from "react-hook-form";
import { FaImage, FaUser } from "react-icons/fa";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";
import z, { isValid } from "zod";

/**
 *
 * @param {{data?: z.infer<typeof CreatePackageSchema>, className?: string, id: string}} param0
 * @returns
 */
function UpdatePackageForm({ data, className, id }) {
  const [loading, startSubmit] = useTransition();

  const form = useForm({
    resolver: zodResolver(CreatePackageSchema),
    defaultValues: {
      name: data?.name,
      image: data?.image,
      duration: data?.duration,
      departure_location: data?.departure_location,
      destination: data?.destination,
      price: data?.price,
      departure_date: data?.departure_date,
      description: data?.description,
      contact_number: data?.contact_number,
      guide_name: data?.guide_name,
      guide_email: data?.guide_email,
      guide_photo: data?.guide_photo,
    },
    disabled: loading,
  });

  const navigate = useNavigate();

  const handleSubmit = useCallback(
    (
      /** @type {{ name?: string; image?: string; duration?: string; departure_location?: string; destination?: string; price?: number; departure_date?: string; description?: string; contact_number?: string; guide_name?: string; guide_email?: string; guide_photo?: string; }} */ values
    ) => {
      startSubmit(async () => {
        const results = await updatePackage(id, values);
        if (results.error) {
          toast.error("Failed to create package.");
        } else {
          toast.success("Package created successfully.");
          navigate("/my-package");
        }
      });
    },
    [navigate]
  );

  const imageUrl = form.watch("image");
  const isValidImageUrl = useMemo(
    () => z.string().url().safeParse(imageUrl).success,
    [imageUrl]
  );

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(handleSubmit)}
        className={cn("space-y-4", className)}
      >
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem className="col-span-full">
              <FormLabel>Tour Name</FormLabel>
              <FormControl>
                <Textarea
                  className="resize-none"
                  placeholder="Eg: Galapagos Escapade"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="image"
          render={({ field }) => (
            <FormItem className={""}>
              <div className="card w-full">
                <div className="card-body ring-primary ring-offset-base-100 w-40 rounded-lg ring-2 ring-offset-2">
                  {imageUrl && isValidImageUrl ? (
                    <img src={imageUrl} alt="Tour image" />
                  ) : (
                    <FaImage className="size-full" />
                  )}
                </div>
              </div>

              <FormLabel>Image URL</FormLabel>
              <FormControl>
                <Input
                  placeholder="Eg: https://example.com/image.jpg"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <span></span>
        <FormField
          control={form.control}
          name="duration"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Duration</FormLabel>
              <FormControl>
                <Input placeholder="Eg: 5 days 4 nights" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="departure_location"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Departure Location</FormLabel>
              <FormControl>
                <Input placeholder="Eg: New York City" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="destination"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Destination</FormLabel>
              <FormControl>
                <Input placeholder="Eg: Galapagos Islands" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="price"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Price</FormLabel>
              <FormControl>
                <Input type="number" placeholder="Eg: 1500" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="departure_date"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Departure Date</FormLabel>
              <FormControl>
                <Input type="date" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem className={"col-span-full"}>
              <FormLabel>Description</FormLabel>
              <FormControl>
                <Textarea
                  rows={4}
                  className="resize-none"
                  placeholder="Eg: Explore the wonders of the islands"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="contact_number"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Contact Number</FormLabel>
              <FormControl>
                <Input placeholder="Eg: +1-555-123-4567" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <span className="text-xs text-gray-500 col-span-full">
          Guide Details
        </span>
        <FormField
          control={form.control}
          name="guide_photo"
          render={({ field }) => (
            <FormItem className={"row-span-2"}>
              <div className="avatar justify-self-center">
                <div className="ring-primary ring-offset-base-100 w-24 rounded-full ring-2 ring-offset-2">
                  {field.value ? (
                    <img src={field.value} alt="Guide Photo" />
                  ) : (
                    <FaUser className="size-full" />
                  )}
                </div>
              </div>

              <FormLabel>Guide Photo URL</FormLabel>

              <FormControl>
                <Input
                  readOnly
                  placeholder="https://example.com/image.jpg"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="guide_name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Guide Name</FormLabel>
              <FormControl>
                <Input readOnly {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="guide_email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Guide Email</FormLabel>
              <FormControl>
                <Input readOnly {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <button type="submit" disabled={loading} className="btn btn-warning">
          {loading ? "Submitting..." : "Update Package"}
        </button>
      </form>
    </Form>
  );
}

export default UpdatePackageForm;
