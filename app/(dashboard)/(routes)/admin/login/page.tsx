"use client";
import { useState } from "react";

export default function AdminLoginPage() {
    const [password, setPassword] = useState("");
  const [error, setError] = useState("");

    async function handleSubmit(e: React.FormEvent) {
      e.preventDefault();// مهم فشخ 
try{
      const res = await fetch("/api/admin/login", {
        method: "POST",
        body: JSON.stringify({ password }),
      });
  
      if (res.ok) {
        window.location.href = "/admin";
      } else {
        setError("Password غلط");
      }}catch(err){
        setError("حدث خطأ ما. حاول مرة أخرى.");
      }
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
