import PackageForm from "@/components/features/package/package-form";
import SiteLoading from "@/components/ui/site-loading";
import useAuth from "@/hooks/useAuth";
import { PackagePlus } from "lucide-react";
import React from "react";

function AddPackagePage() {
  const { user } = useAuth();
  // console.log("User", user);

  if (!user) {
    return <SiteLoading />;
  }

  return (
    <section>
      <div className="card">
        <div className="card-body">
          <p className="card-title">
            <PackagePlus /> Add Package
          </p>
          <p className="text-xs text-gray-500">
            Host your tour, meet your guests, and get paid.
          </p>
          <PackageForm
            data={{
              guide_email: user?.email,
              guide_photo: user?.photoURL,
              guide_name: user?.displayName,
            }}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          />
        </div>
      </div>
    </section>
  );
}

export default AddPackagePage;
