"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { authClient } from "@/lib/api";

export default function AuthForm({ register }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const nextPage = () => new URLSearchParams(window.location.search).get("next") || "/";

  async function submit(e) {
    e.preventDefault();
    const { name, email, image, password } = Object.fromEntries(new FormData(e.target));
    if (register && (!/[A-Z]/.test(password) || !/[a-z]/.test(password) || password.length < 6))
      return setError("Password needs 6+ characters, one uppercase and one lowercase letter.");
    setError("");
    const res = register
      ? await authClient.signUp.email({ name, email, image, password })
      : await authClient.signIn.email({ email, password });
    if (res.error) return toast.error(res.error.message || "Something went wrong");
    toast.success(register ? "Registered. Please log in." : "Logged in");
    router.push(register ? "/login" : nextPage());
  }
  async function google() {
    const res = await authClient.signIn.social({ provider: "google", callbackURL: register ? "/" : nextPage() });
    if (res.error) toast.error(res.error.message || "Google login failed");
  }

  return (
    <div className="max-w-sm mx-auto space-y-3">
      <h2>{register ? "Register" : "Login"}</h2>
      <form onSubmit={submit} className="space-y-3">
        {register && <input name="name" required placeholder="Name" className="input w-full" />}
        <input name="email" type="email" required placeholder="Email" className="input w-full" />
        {register && <input name="image" type="url" placeholder="Photo URL" className="input w-full" />}
        <input name="password" type="password" required placeholder="Password" className="input w-full" />
        {error && <p className="text-error">{error}</p>}
        {!register && <button type="button" className="link" onClick={() => toast("Password reset is not available yet")}>Forgot Password?</button>}
        <button className="btn btn-primary w-full">{register ? "Register" : "Login"}</button>
      </form>
      <button className="btn w-full" onClick={google}>Continue with Google</button>
      <p>{register ? "Have an account?" : "New here?"} <Link className="link" href={register ? "/login" : "/register"}>{register ? "Login" : "Register"}</Link></p>
    </div>
  );
}
