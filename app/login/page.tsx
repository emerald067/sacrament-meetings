import type { Metadata } from "next";
import LoginForm from "@/components/LoginForm";

export const metadata: Metadata = {
  title: "Sign In",
  description:
    "Sign in to manage the Sacrament Meeting Planner.",
};

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-md">
        <h1 className="mb-3 text-center text-3xl font-bold text-blue-900">
          Bishopric Sign In
        </h1>

        <p className="mb-8 text-center text-gray-600">
          Sign in to manage sacrament meeting schedules and details.
        </p>

        <LoginForm />
      </div>
    </main>
  );
}