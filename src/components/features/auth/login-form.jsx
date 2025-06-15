import React, { useCallback, useTransition } from "react";
import { Link, useLocation } from "react-router";
import { FaGoogle, FaKey, FaSpinner } from "react-icons/fa";
import useAuth from "@/hooks/useAuth";
import { toast } from "react-toastify";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import PasswordInput from "@/components/ui/password-input";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const FormSchema = z.object({
  email: z.string().email(),
  password: z.string(),
});

const LoginForm = () => {
  const form = useForm({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const { login, googleLogin } = useAuth();
  const [loading, startLogin] = useTransition();
  const location = useLocation();

  const handleLogin = useCallback(
    (values) => {
      startLogin(async () => {
        const { email, password } = values;
        try {
          const session = await login(email, password);
          const token = await session.user.getIdToken();
          localStorage.setItem("token", token);
          toast.success(`Login successful`);
          window.location.pathname = location.state?.from ?? "/";
        } catch (err) {
          console.error("Login error:", err);
          toast.error("Invalid credentials");
        }
      });
    },
    [location.state?.from, login]
  );

  const handleGoogleLogin = useCallback(() => {
    startLogin(async () => {
      try {
        const session = await googleLogin();
        const token = await session.user.getIdToken();
        localStorage.setItem("token", token);
        toast.success("Login successful");
        window.location.pathname = location.state?.from ?? "/";
      } catch (err) {
        console.error("Google login error:", err);
        toast.error("Google login failed");
      }
    });
  }, [googleLogin, location.state?.from]);
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-full max-w-md  p-8 rounded-lg shadow-lg border border-gray-200">
        <h2 className="text-3xl font-bold text-center mb-6">Login</h2>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleLogin)} className="space-y-4">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter your email" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <FormControl>
                    <PasswordInput
                      placeholder="Enter your password"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div>
              <Button
                disabled={loading}
                type="submit"
                className="bg-blue-500 hover:bg-blue-400 w-full mt-4"
              >
                {loading && <FaSpinner className="animate-spin" />} Login
              </Button>
            </div>
          </form>
        </Form>

        <div className="mt-4 text-center">
          <Button
            onClick={handleGoogleLogin}
            disabled={loading}
            variant={"outline"}
            className="mt-4 w-full"
          >
            <FaGoogle className="mr-2 text-xl" />
            Login with Google
          </Button>
        </div>

        <div className="mt-4 text-center">
          <p className="text-sm ">
            Don't have an account?{" "}
            <Link to="/register" className="link hover:underline">
              Register here
            </Link>
          </p>
        </div>

        <Link
          to="/recover"
          className="mt-4 w-full btn btn-warning btn-sm rounded-lg"
        >
          <FaKey className="mr-2 text-xl" />
          Forget Password?
        </Link>
      </div>
    </div>
  );
};

export default LoginForm;
