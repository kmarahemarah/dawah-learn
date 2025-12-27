"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function AdminLoginPage() {
    const [password, setPassword] = useState("");
const router=useRouter();
   async function handleSubmit(e: React.FormEvent) {
  e.preventDefault();

  try {
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ password }),
    });

    if (!res.ok) throw new Error("Unauthorized");

    const data = await res.json();
    router.push(`/admin/cardcreat/${data.cardId}`);
  } catch (err) {
    console.log("Login failed");}
}

    

  return (<div>

    <form onSubmit={handleSubmit}  className="max-w-sm mx-auto mt-24 p-4">
      <input
        type="password"
        placeholder="ادخل كلمة المرور"
        value={password} 
        onChange={(e) => setPassword(e.target.value)}
        className="border p-2 rounded w-full"
      />
       <button onClick={handleSubmit}>Login</button>
     
    </form>
  </div>
  );
}
