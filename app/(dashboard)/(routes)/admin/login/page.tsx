"use client";
import { useState } from "react";

export default function AdminLoginPage() {
    const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function submit() {
    const res = await fetch("/api/admin/login", {
      method: "POST",
      body: JSON.stringify({ password }),
    });

    if (res.ok) {
      window.location.href = "/admin";
    } else {
      setError("Password غلط");
    }
  }

  return (
    <form onSubmit={submit} className="max-w-sm mx-auto mt-24 p-4">
      <input
        type="password"
        placeholder="ادخل كلمة المرور"
        value={password} 
        onChange={(e) => setPassword(e.target.value)}
        className="border p-2 rounded w-full"
      />
       <button onClick={submit}>Login</button>
     
    </form>
  );
}
