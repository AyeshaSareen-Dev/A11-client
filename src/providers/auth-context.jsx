import { createContext, useContext } from "react";

export const AuthContext = createContext(null);

export const useAuthContext = () => useContext(AuthContext);

export class AuthContextError extends Error {
  constructor(message = "AuthContext Error") {
    super(message);
    this.name = "AuthContextError";
  }
}
