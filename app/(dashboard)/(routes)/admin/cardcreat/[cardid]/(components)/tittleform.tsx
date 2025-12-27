'use client'
import { Input } from "@/components/ui/input";
import { FormEvent, useState } from "react";

type TittleFormProps = { cardid: string };

const TittleForm = ({ cardid }: TittleFormProps) => {
  const [tittle, settittle] = useState("");
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault(); // مهم فشخ
    try {
      await fetch(`/api/admin/${cardid}`, {
        method: "PATCH",
        body: JSON.stringify({ tittle }),//it must be the same name as in the database
      });
    } catch (err) {
      console.log("error");
    }
  }

  return (
    <div className="mb-4">
      <div className="flex justify-between items-center mb-1">
        <label className="font-medium text-sm">
          عنوان الشبهة <span className="text-red-500">*</span>
        </label>
      </div>
      <form onSubmit={handleSubmit}>
        <Input onChange={(e) => settittle(e.target.value)} placeholder="أدخل عنوان الشبهة" className="text-right" />
      </form>
    </div>
  );
};

export default TittleForm;