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
import PackageCard from "../home/package-card";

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
  const limit = Number.parseInt(params.get("limit") || "9");
  const search = params.get("search") || "";

  const { data, isFetching, error } = useSuspenseQuery({
    queryKey: ["packages", variant, page, limit, search],
    queryFn: () =>
      variant === "default"
        ? getPackages(page, limit, search)
        : getUserPackages(page, limit, search),
  });

  const [sortby, setSortBy] = React.useState(false);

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
          <button
            className="btn btn-outline join-item mr-2"
            onClick={() => setSortBy((old) => !old)}
          >
            Sort {!sortby ? "Asc" : "Desc"}
          </button>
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
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {packages
            .sort((a, b) => {
              if (sortby) {
                return b.price - a.price;
              } else {
                return a.price - b.price;
              }
            })
            .map((pkg) => (
              <PackageCard key={pkg.id} data={pkg} />
            ))}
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
