'use client'
import { Input } from "@/components/ui/input";
import { useRouter } from "next/navigation";
import {  useState } from "react";

type TittleFormProps = { cardid: string, initialTittle?: string };
const TittleForm = ({ cardid,initialTittle }: TittleFormProps) => {
  const router=useRouter();
  const [tittle, settittle] = useState(initialTittle ||"");//initialTittle is the one that comes from the database and make the title shown the same as the database
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault(); // مهم فشخ
    try {
      await fetch(`/api/admin/${cardid}`, {
        method: "PATCH",
        body: JSON.stringify({ tittle }),//it must be the same name as in the database
      });
      router.refresh();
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
        <Input value={tittle} onChange={(e) => settittle(e.target.value)} placeholder="أدخل عنوان الشبهة" className="text-right" />
      </form>
    </div>
  );
};

export default TittleForm;