"use client";

import LoadingDots from "@/components/LoadingDots";
import { registerSchema } from "@/lib/schemaValidation";
import { zodResolver } from "@hookform/resolvers/zod";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import z from "zod";

const RegisterPage = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  type formDataType = z.infer<typeof registerSchema>;
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<formDataType>({ resolver: zodResolver(registerSchema) });
  const handleRegisterSubmit = async (formData: formDataType) => {
    setLoading(true);
    const result = await fetch("/api/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: formData.email,
        username: formData.username,
        password: formData.password,
      }),
    });

    const resp = await result.json();
    setLoading(false);

    if (resp.success) {
      toast.success("User created successfully");

      // ✅ Auto-login after signup
      await signIn("credentials", {
        email: formData.email,
        password: formData.password,
        redirect: true,
        callbackUrl: "/", // or your dashboard
      });
    } else if (resp.message === "User already exists") {
      toast.error("User already exists, redirecting to sign in...", {
        autoClose: 1000,
      });

      // ✅ Delay + redirect to login page
      setTimeout(() => {
        router.push("/sign-in");
      }, 1500);
    } else {
      toast.error(resp?.message || "Something went wrong");
    }
  };
  return (
    <div>
      <h1 className="text-4xl text-center font-bold my-5">Register Here</h1>
      <div>
        <form
          className="w-full max-w-xl p-5 flex flex-col gap-5 mx-auto"
          onSubmit={handleSubmit(handleRegisterSubmit)}
        >
          <div>
            <label htmlFor="email" className="text-xl font-bold text-amber-200">
              Email
            </label>

            <input
              type="email"
              id="email"
              {...register("email")}
              placeholder="Enter your email"
              className="w-full bg-amber-50 py-3 px-5 pr-12 rounded-lg text-black mt-2"
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">
                {errors.email.message}
              </p>
            )}
          </div>
          <div>
            <label
              htmlFor="password"
              className="text-xl font-bold text-amber-200"
            >
              Password
            </label>
            <div className="relative mt-2">
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                {...register("password")}
                placeholder="Enter your password"
                className="w-full bg-amber-50 py-3 px-5 pr-12 rounded-lg text-black"
              />

              {/* Toggle icon inside input */}
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute inset-y-0 right-3 flex items-center justify-center text-black hover:text-gray-600 cursor-pointer"
                title={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? "🙈" : "👁️"}
              </button>
            </div>

            {errors.password && (
              <p className="text-red-500 text-sm mt-1">
                {errors.password.message}
              </p>
            )}
          </div>
          <div>
            <label
              htmlFor="username"
              className="text-xl font-bold text-amber-200"
            >
              User Name
            </label>

            <input
              type="text"
              id="username"
              {...register("username")}
              placeholder="Enter your username"
              className="w-full bg-amber-50 py-3 px-5 pr-12 rounded-lg text-black mt-2"
            />
            {errors.username && (
              <p className="text-red-500 text-sm mt-1">
                {errors.username.message}
              </p>
            )}
          </div>

          {/* submit button */}
          <div>
            <button
              className="hover:bg-amber-200 hover:tracking-widest duration-200 mt-5 font-bold uppercase tracking-wider rounded-lg w-full text-xl py-2 text-gray-950 bg-amber-300 cursor-pointer px-2"
              type="submit"
            >
              {loading ? <LoadingDots text="Just a moment!!!" /> : "Register"}
            </button>
            <p className="text-center hover:underline duration-200 hover:text-blue-400">
              <Link href={"/sign-in"}>Already a member? Log in</Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RegisterPage;
