import PackageForm from "@/components/features/package/package-form";
import UpdatePackageForm from "@/components/features/package/update-package-form";
import SiteLoading from "@/components/ui/site-loading";
import useAuth from "@/hooks/useAuth";
import { Edit } from "lucide-react";
import React from "react";
import { useLoaderData, useNavigate, useParams } from "react-router";

function EditPackagePage() {
  const data = useLoaderData();

  const { user } = useAuth();
  // console.log("User", user);

  const navigate = useNavigate();

  if (!user) {
    return <SiteLoading />;
  }

  if (!data) {
    navigate("/");
    return null;
  }

  const packageData = data.payload;

  return (
    <section>
      <div className="card">
        <div className="card-body">
          <p className="card-title">
            <Edit /> Edit Package
          </p>
          <p className="text-xs text-gray-500">
            Host your tour, meet your guests, and get paid.
          </p>
          <UpdatePackageForm
            id={packageData.id}
            data={packageData}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          />
        </div>
      </div>
    </section>
  );
}

export default EditPackagePage;
