"use client";

import { useCallback, useEffect, useState } from "react";
import {
  auth as FirebaseAuth,
  storage as FirebaseStorage,
} from "../lib/firebase";
import { AuthContextError, useAuthContext } from "../providers/auth-context";
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  updatePassword,
  updateProfile,
} from "firebase/auth";
import { ref, uploadBytes } from "firebase/storage";

export class UserNotFoundError extends Error {
  constructor(message = "User not found") {
    super(message);
    this.name = "UserNotFoundError";
  }
}

export default function useAuth() {
  const context = useAuthContext();
  if (!context)
    throw new AuthContextError("useAuth must be used within AuthProvider");

  const [user, setUser] = useState(null);

  // Listen to auth state change here
  useEffect(() => {
    const unsubscribe = FirebaseAuth.onAuthStateChanged((user) => {
      setUser(user);
    });

    return unsubscribe;
  }, []);

  const login = useCallback((/** @type {string} */ email, /** @type {string} */ password) => {
    return signInWithEmailAndPassword(FirebaseAuth, email, password);
  }, []);

  const googleLogin = useCallback(() => {
    const googleProvider = new GoogleAuthProvider();
    return signInWithPopup(FirebaseAuth, googleProvider);
  }, []);

  const signOut = useCallback(() => {
    return FirebaseAuth.signOut();
  }, []);

  const signUp = useCallback((/** @type {string} */ email, /** @type {string} */ password) => {
    return createUserWithEmailAndPassword(FirebaseAuth, email, password);
  }, []);

  const setProfile = useCallback((/** @type {import("@firebase/auth").User} */ mUser, /** @type {any} */ displayName, /** @type {any} */ photoURL) => {
    if (!mUser) throw new UserNotFoundError();
    return updateProfile(mUser, { displayName, photoURL });
  }, []);

  const setPassword = useCallback((/** @type {import("@firebase/auth").User} */ mUser, /** @type {string} */ password) => {
    if (!mUser) throw new UserNotFoundError();
    return updatePassword(mUser, password);
  }, []);

  const resetPasswordEmail = useCallback((/** @type {string} */ email) => {
    return sendPasswordResetEmail(FirebaseAuth, email);
  }, []);

  const uploadImage = useCallback((/** @type {{ name: string; bytes: Blob | ArrayBuffer | Uint8Array<ArrayBufferLike>; }} */ file, /** @type {string | number | boolean} */ email) => {
    return uploadBytes(
      ref(
        FirebaseStorage,
        `images/${encodeURIComponent(email)}.${file.name.split(".").pop()}`
      ),
      file.bytes
    );
  }, []);

  return {
    user,
    login,
    googleLogin,
    signOut,
    signUp,
    setProfile,
    setPassword,
    resetPasswordEmail,
    uploadImage,
  };
}
