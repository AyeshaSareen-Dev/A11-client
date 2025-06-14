import { createContext, useContext } from "react";

export const SiteTitleContext = createContext({
  siteTitle: "BookTrip",
});
export const useSiteTitle = () => useContext(SiteTitleContext);
