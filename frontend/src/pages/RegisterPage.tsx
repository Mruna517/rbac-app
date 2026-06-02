import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../api/authApi";
import type { RegisterRequest } from "../types/auth";

function RegisterPage() {
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<RegisterRequest>();

  const onSubmit = async (data: RegisterRequest) => {
    try {
      setError("");

      await registerUser(data);

      navigate("/login");
    } catch {
      setError("Registration failed. Email may already exist.");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md rounded-lg bg-white p-6 shadow">
        <h1 className="mb-6 text-center text-2xl font-bold">
          Register
        </h1>

        {error && (
          <p className="mb-4 rounded bg-red-100 p-3 text-sm text-red-600">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <input
            type="text"
            placeholder="Name"
            className="w-full rounded border px-3 py-2"
            {...register("name", { required: true })}
          />

          <input
            type="email"
            placeholder="Email"
            className="w-full rounded border px-3 py-2"
            {...register("email", { required: true })}
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full rounded border px-3 py-2"
            {...register("password", {
              required: true,
              minLength: 6,
            })}
          />

          <select
            className="w-full rounded border px-3 py-2"
            {...register("role", { required: true })}
          >
            <option value="USER">USER</option>
            <option value="ADMIN">ADMIN</option>
          </select>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded bg-green-600 py-2 text-white hover:bg-green-700"
          >
            {isSubmitting ? "Registering..." : "Register"}
          </button>
        </form>

        <p className="mt-4 text-center text-sm">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-600">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default RegisterPage;