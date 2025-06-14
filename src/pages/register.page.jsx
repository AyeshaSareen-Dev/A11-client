import RegisterForm from "@/components/features/auth/register-form";
import useAuth from "@/hooks/useAuth";
import React, { useEffect } from "react";
import { useNavigate } from "react-router";

const RegisterPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) navigate("/");
  }, [navigate, user]);

  return <RegisterForm />;
};

export default RegisterPage;
