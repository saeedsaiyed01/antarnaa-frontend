"use client";

import { useRouter } from "next/navigation";
import LoginForm from "@/components/nonUserLogin/login";
import { loginAdmin } from "@/lib/api";
import toast from "react-hot-toast";
import useAuthStore from "@/store/authStore";

export default function AdminLogin() {
  const router = useRouter();
  const { setToken } = useAuthStore();

  const handleLogin = async (formData) => {
    try {
      console.log(formData);
      const res = await loginAdmin(formData);
      const { token } = res;
      setToken(token);
      router.push("/dashboard/admin");
      toast.success("Welcome Admin!");
    } catch (err) {
      console.log(err);
      toast.error("Login failed");
    }
  };

  return <LoginForm role="Admin" onLogin={handleLogin} />;
}
