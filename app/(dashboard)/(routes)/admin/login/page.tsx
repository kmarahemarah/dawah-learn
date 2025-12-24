"use client";
import { useState } from "react";

export default function AdminLoginPage() {
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setErr("");

    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
        credentials: "include",
    });

    setLoading(false);

    if (res.ok) {
      // Redirect بعد delay صغير
      setTimeout(() => {
        window.location.href = "/admin";
      }, 50);
    } else {
      const data = await res.json();
      setErr(data?.error || "Login failed");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-sm mx-auto mt-24 p-4">
      <input
        type="password"
        placeholder="ادخل كلمة المرور"
        value={password} 
        onChange={(e) => setPassword(e.target.value)}
        className="border p-2 rounded w-full"
      />
      <button disabled={loading} className="mt-4 w-full bg-blue-600 text-white p-2 rounded">
        {loading ? "جارٍ..." : "دخول"}
      </button>
      {err && <p className="text-red-500 mt-2">{err}</p>}
    </form>
  );
}
