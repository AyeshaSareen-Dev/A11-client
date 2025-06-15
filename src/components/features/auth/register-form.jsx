import React, { useCallback, useTransition } from "react";
import { Link, useNavigate } from "react-router";
import { FaGoogle, FaSpinner, FaUser } from "react-icons/fa";
import useAuth from "@/hooks/useAuth";
import { toast } from "react-toastify";
import "react-tooltip/dist/react-tooltip.css";
import { z } from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import PasswordInput from "@/components/ui/password-input";
import { Button } from "@/components/ui/button";

const FormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters long"),
  email: z.string().email(),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters long")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter"),
  photoUrl: z.string().url().optional(),
});

const RegisterForm = () => {
  const navigate = useNavigate();

  const [loading, startSignup] = useTransition();
  const { signUp, setProfile, googleLogin } = useAuth();

  const form = useForm({
    resolver: zodResolver(FormSchema),
  });

  const photoUrl = form.watch("photoUrl");

  const handleSignup = useCallback(
    (/** @type {z.infer<typeof FormSchema>} */ values) => {
      startSignup(async () => {
        try {
          const { email, password, name, photoUrl } = values;
          const creds = await signUp(email, password);

          await setProfile(creds.user, name, photoUrl);

          toast.success(`Signup successful! Welcome, ${name}`);

          navigate("/", {
            replace: true,
          });
        } catch (err) {
          console.error("Signup error:", err);
          toast.error(err.message);
        }
      });
    },
    [navigate, setProfile, signUp]
  );

  const handleGoogleLogin = useCallback(() => {
    startSignup(async () => {
      try {
        const session = await googleLogin();
        const token = await session.user.getIdToken();
        localStorage.setItem("token", token);
        toast.success(
          `Signup successful! Welcome ${session?.user?.displayName}`
        );
        navigate("/");
      } catch (err) {
        console.error("Google login error:", err);
        toast.error("Google login failed");
      }
    });
  }, [googleLogin, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center py-8">
      <div className="w-full max-w-md  p-8 rounded-lg shadow-lg border border-gray-200">
        <h2 className="text-3xl font-bold text-center  mb-6">Register</h2>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleSignup)}
            className="space-y-4"
          >
            <FormField
              control={form.control}
              name="photoUrl"
              render={({ field }) => (
                <FormItem>
                  <div className="avatar justify-self-center">
                    <div className="ring-primary ring-offset-base-100 w-24 rounded-full ring-2 ring-offset-2">
                      {photoUrl &&
                      !z.string().url().safeParse(photoUrl).error ? (
                        <img src={photoUrl} />
                      ) : (
                        <FaUser className="size-full" />
                      )}
                    </div>
                  </div>

                  <FormLabel>Photo URL</FormLabel>

                  <FormControl>
                    <Input
                      placeholder="https://example.com/image.jpg"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Full Name</FormLabel>
                  <FormControl>
                    <Input placeholder="John Doe" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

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

            <Button
              type="submit"
              disabled={loading}
              className="w-full mt-4 bg-green-500 hover:bg-green-400 text-white"
            >
              {loading && <FaSpinner className="mr-2 animate-spin" />} Register
            </Button>
          </form>
        </Form>

        <div className="mt-4 text-center">
          <Button
            disabled={loading}
            onClick={handleGoogleLogin}
            variant={"outline"}
            className="w-full mt-4"
          >
            <FaGoogle className="mr-2 text-xl" />
            Register with Google
          </Button>
        </div>

        <div className="mt-4 text-center">
          <p className="text-sm ">
            Already have an account?{" "}
            <Link to="/login" className="link hover:underline">
              Login here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterForm;
