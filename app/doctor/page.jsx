"use client";

import { useRouter } from "next/navigation";
import LoginForm from "@/components/nonUserLogin/login";
import { loginDoctor } from "@/lib/api";
import toast from "react-hot-toast";
import useAuthStore from "@/store/authStore";

export default function DoctorLogin() {
  const router = useRouter();
  const { setToken } = useAuthStore();

  const handleLogin = async (formData) => {
    try {
      console.log(formData);
      const res = await loginDoctor(formData);
      const { token } = res;
      setToken(token);
      router.push("/dashboard/doctor");
      toast.success("Hii Doctor!");
    } catch (err) {
      console.log(err);
      toast.error("login failed");
    }
  };

  return <LoginForm role="Doctor" onLogin={handleLogin} />;
}
