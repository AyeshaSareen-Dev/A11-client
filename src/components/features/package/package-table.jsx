import getPackages from "@/api/package/get-packages";
import getUserPackages from "@/api/package/get-user-packages";
import ErrorFallback from "@/components/ui/error-fallback";
import NoDataAnim from "@/components/ui/no-data-anim";
import cn from "@/utils/cn";
import { useSuspenseQuery } from "@tanstack/react-query";
import { MoreVertical, RefreshCcw } from "lucide-react";
import React, { useCallback } from "react";
import { FaEye, FaSearch, FaTrash } from "react-icons/fa";
import { Link, useNavigate, useSearchParams } from "react-router";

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
    queryKey: ["packages", variant, page, limit, search],
    queryFn: () =>
      variant === "default"
        ? getPackages(page, limit, search)
        : getUserPackages(page, limit, search),
  });

  const navigate = useNavigate();

  const handleSearch = useCallback(
    (e) => {
      e.preventDefault();
      const formData = new FormData(e.target);
      const search = formData.get("search");
      navigate(`?search=${search}`);
    },
    [navigate]
  );

  if (error && !isFetching) {
    return <ErrorFallback />;
  }

  const packages = data?.payload;
  const meta = data?.meta;

  return (
    <>
      {/* Searchbar */}
      <form onSubmit={handleSearch} className="self-end">
        <div className="join">
          <div>
            <label className="input join-item">
              <FaSearch />
              <input
                type="search"
                name="search"
                defaultValue={search}
                placeholder="Search..."
              />
            </label>
          </div>
          <button className="btn btn-neutral join-item">Go</button>
        </div>
      </form>
      {packages?.length > 0 ? (
        <div className="overflow-x-auto grow">
          <table className="table">
            {/* head */}
            <thead>
              <tr>
                {TABLE_HEADERS.map((header) => (
                  <th key={header}>{header}</th>
                ))}
                {variant === "user" && <th>Actions</th>}
                <th></th>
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
                        <span className="line-clamp-3 text-ellipsis break-words">
                          {pkg[key]}
                        </span>
                      )}
                    </td>
                  ))}
                  {variant === "user" && (
                    <td>
                      <button
                        className="btn"
                        popoverTarget={`popover-${idx}`}
                        style={
                          {
                            anchorName: "--anchor-1",
                          } /* as React.CSSProperties */
                        }
                      >
                        <MoreVertical />
                      </button>
                      <ul
                        className="dropdown menu w-52 rounded-box bg-base-100 shadow-sm ring ring-gray-500"
                        popover="auto"
                        id={`popover-${idx}`}
                        style={
                          {
                            positionAnchor: "--anchor-1",
                          } /* as React.CSSProperties */
                        }
                      >
                        <li>
                          <Link
                            to={`/edit-package/${pkg.id}`}
                            className="items-center"
                          >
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
                    </td>
                  )}
                  <td>
                    <Link to={`/package/${pkg.id}`} className="btn btn-info"><FaEye/>View</Link>
                    
                  </td>
                </tr>
              ))}
            </tbody>
            {/* foot */}
            <tfoot>
              <tr>
                {TABLE_HEADERS.map((header) => (
                  <th key={header}>{header}</th>
                ))}
                {variant === "user" && <th>Actions</th>}
                <th></th>
              </tr>
            </tfoot>
          </table>
        </div>
      ) : (
        <div className="flex flex-col justify-center items-center grow">
          <NoDataAnim className={"min-h-0 grow w-full self-center"} />
          <p className="text-lg md:text-2xl">No packages found.</p>
        </div>
      )}
      {/* Pagination */}
      <div className="join self-center">
        {meta.page == 1 ? (
          <button className="join-item btn" disabled>
            «
          </button>
        ) : (
          <Link to={`?page=${meta.page - 1}`} className="join-item btn">
            «
          </Link>
        )}
        <button className="join-item btn">Page {meta.page}</button>
        {meta.page == meta.pageCount ? (
          <button className="join-item btn" disabled>
            »
          </button>
        ) : (
          <Link to={`?page=${meta.page + 1}`} className="join-item btn">
            »
          </Link>
        )}
      </div>
    </>
  );
}

export default PackageTable;
