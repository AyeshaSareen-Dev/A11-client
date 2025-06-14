import { useEffect } from "react";
import { useLocation } from "react-router";
import router from "../routes/routes";

export default function SiteTitleProvider({ children }) {
  const location = useLocation();
  useEffect(() => {
    const navItem = router.routes[0].children.find((item) =>
      location.pathname.endsWith(item.path)
    );
    document.title = `${navItem?.title ?? ""}${
      navItem?.title ? " |" : ""
    } BookTrip`;
  }, [location]);
  return <>{children}</>;
}
