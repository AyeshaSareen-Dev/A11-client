import React, { useEffect } from "react";
import LoginForm from "@/components/features/auth/login-form";
import useAuth from "@/hooks/useAuth";
import { useNavigate } from "react-router";

const LoginPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) navigate("/");
  }, [navigate, user]);

  return <LoginForm />;
};

export default LoginPage;
