import getPackages from "@/api/package/get-packages";
import getUserPackages from "@/api/package/get-user-packages";
import ErrorFallback from "@/components/ui/error-fallback";
import cn from "@/utils/cn";
import { useSuspenseQuery } from "@tanstack/react-query";
import { MoreVertical, RefreshCcw } from "lucide-react";
import React from "react";
import { FaTrash } from "react-icons/fa";
import { Link, useSearchParams } from "react-router";

const TABLE_HEADERS = [
  "Image",
  "Name",
  "Destination",
  "Duration",
  "Description",
  "Price",
  "Departure Location",
  "Departure Date",
  "Contact Number",
  "Guide Photo",
  "Guide Name",
  "Guide Email",
];
const ACCESS_KEYS = [
  "image",
  "name",
  "destination",
  "duration",
  "description",
  "price",
  "departure_location",
  "departure_date",
  "contact_number",
  "guide_photo",
  "guide_name",
  "guide_email",
];

/**
 *
 * @param {{variant?: 'default' | 'user'}} param0
 * @returns
 */
function PackageTable({ variant = "default" }) {
  const [params, _] = useSearchParams();
  const page = Number.parseInt(params.get("page") || "1");
  const limit = Number.parseInt(params.get("limit") || "10");
  const search = params.get("search") || "";

  const { data, isFetching, error } = useSuspenseQuery({
    queryKey: ["packages"],
    queryFn: () =>
      variant === "default"
        ? getPackages(page, limit, search)
        : getUserPackages(page, limit, search),
  });

  if (error && !isFetching) {
    return <ErrorFallback />;
  }

  const packages = data.payload;

  return (
    <div className="overflow-x-auto grow">
      <table className="table">
        {/* head */}
        <thead>
          <tr>
            {TABLE_HEADERS.map((header) => (
              <th key={header}>{header}</th>
            ))}
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {/* row 1 */}
          {packages.map((pkg, idx) => (
            <tr key={pkg.id}>
              {ACCESS_KEYS.map((key) => (
                <td
                  key={key}
                  className={cn(
                    "min-w-56",
                    (key.includes("image") || key.includes("photo")) &&
                      "min-w-32"
                  )}
                >
                  {key.includes("image") || key.includes("photo") ? (
                    <img
                      className={cn(
                        "ring ring-gray-500 rounded-md w-32 aspect-square object-contain object-center bg-gray-500/20",
                        key.includes("photo") && "rounded-full"
                      )}
                      src={pkg[key]}
                    />
                  ) : (
                    <span className="line-clamp-3 text-ellipsis">
                      {pkg[key]}
                    </span>
                  )}
                </td>
              ))}
              <td>
                <button
                  className="btn"
                  popoverTarget={`popover-${idx}`}
                  style={
                    { anchorName: "--anchor-1" } /* as React.CSSProperties */
                  }
                >
                  <MoreVertical />
                </button>
              </td>

              <ul
                className="dropdown menu w-52 rounded-box bg-base-100 shadow-sm ring ring-gray-500"
                popover="auto"
                id={`popover-${idx}`}
                style={
                  { positionAnchor: "--anchor-1" } /* as React.CSSProperties */
                }
              >
                <li>
                  <Link to={`/edit-package/${pkg.id}`} className="items-center">
                    <RefreshCcw className="size-4 mr-1" />
                    Update
                  </Link>
                </li>
                <li>
                  <Link
                    to={`/edit-package/${pkg.id}?delete=true`}
                    className="items-center text-red-400"
                  >
                    <FaTrash className="size-4 mr-1" />
                    Delete
                  </Link>
                </li>
              </ul>
            </tr>
          ))}
        </tbody>
        {/* foot */}
        <tfoot>
          <tr>
            {TABLE_HEADERS.map((header) => (
              <th key={header}>{header}</th>
            ))}
            <th>Actions</th>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}

export default PackageTable;
