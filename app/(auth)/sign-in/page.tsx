"use client";

import LoadingDots from "@/components/LoadingDots";
import { signInSchema } from "@/lib/schemaValidation";
import { zodResolver } from "@hookform/resolvers/zod";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import z from "zod";

const SignInPage = () => {
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  type FormData = z.infer<typeof signInSchema>;
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(signInSchema) });
  zodResolver;
  const handleSignInSubmit = async (data: FormData) => {
    setLoading(true);
    const { email, password } = data;
    try {
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });
      setLoading(false);
      if (result?.error) {
        console.log("Login failed:", result.error);
        toast.error("Wrong Email or Password"); // or show a UI error
        return;
      }

      if (result?.ok) {
        console.log("Login successful");
        router.push("/"); // or your protected route
      }
    } catch (error) {
      setLoading(false);
      console.error("Unexpected error:", error);
      toast.error("Something went wrong. Please try again.");
    }
  };

  return (
    <div
      className="flex items-center w-full min-h-screen bg-gray-950 p-8 text-white"
      onSubmit={handleSubmit(handleSignInSubmit)}
    >
      <form className="mx-auto w-full max-w-lg flex flex-col space-y-5">
        <div>
          <label htmlFor="email" className="text-3xl font-bold text-amber-200">
            Email
          </label>
          <input
            type="email"
            id="email"
            className="w-full bg-amber-50 py-3 px-5 rounded-lg text-black mt-2"
            {...register("email")}
            placeholder="Enter your email"
          />
          {errors.email && (
            <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
          )}
        </div>
        <div>
          <label
            htmlFor="password"
            className="text-3xl font-bold text-amber-200"
          >
            Password
          </label>
          <input
            type="password"
            id="password"
            className="w-full bg-amber-50 py-3 px-5 rounded-lg text-black mt-2"
            {...register("password")}
            placeholder="Enter your password"
          />
          {errors.password && (
            <p className="text-red-500 text-sm mt-1">
              {errors.password.message}
            </p>
          )}
        </div>

        <div>
          <button
            className="hover:bg-amber-200 hover:tracking-widest duration-200 mt-5 font-bold uppercase tracking-wider rounded-lg w-full text-2xl py-2 text-gray-950 bg-amber-300 cursor-pointer px-2"
            type="submit"
          >
            {loading ? <LoadingDots text="Just a moment!!!" /> : "Sign In"}
          </button>
          <p className="text-center hover:underline duration-200 hover:text-blue-400">
            <Link href={"/register"}>Not a member? Register</Link>
          </p>
        </div>
      </form>
    </div>
  );
};

export default SignInPage;
