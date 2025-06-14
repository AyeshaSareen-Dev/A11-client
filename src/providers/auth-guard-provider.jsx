import React, { useEffect } from "react";
import { useLocation, useNavigate } from "react-router";
import { auth as FirebaseAuth } from "../lib/firebase";

const AuthGuardProvider = ({ children }) => {
  // auth guard
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const unsubscribe = FirebaseAuth.onAuthStateChanged((user) => {
      if (!user) {
        navigate("/login", { state: { from: location.pathname } });
      }
    });

    return unsubscribe;
  }, [navigate, location]);
  return <>{children}</>;
};

export default AuthGuardProvider;
