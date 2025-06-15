import React, { useEffect } from "react";
import { auth as FirebaseAuth } from "../lib/firebase";

const AuthTokenProvider = ({ children }) => {
  useEffect(() => {
    const unsubscribe = FirebaseAuth.onIdTokenChanged((user) => {
      if (user) {
        user.getIdToken().then((token) => {
          localStorage.setItem("token", token);
        });
      }
    });

    return unsubscribe;
  }, []);

  return <>{children}</>;
};

export default AuthTokenProvider;
