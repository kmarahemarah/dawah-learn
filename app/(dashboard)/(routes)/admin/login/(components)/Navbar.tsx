'use client';
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

const NavbarForm = () => {
    const router = useRouter();
    const handleLogout = async (e: React.FormEvent) => {
        e.preventDefault();
        try{
        const res= await fetch("/api/admin/logout", {
          method: "DELETE",
        });
        if (res.ok) {
            router.push("/admin/login");
        }
      }catch(err){
        console.error("Logout failed", err);
      }}
    return ( 
          <div className="w-full border-b  bg-white py-2 text-center text-sm text-gray-700">
        إضافة شبهة جديدة
        <div className=" flex justify-center   text-gray-500 mt-1">

<div className="pt-2 relative text-xl ">

          الرئيسية &gt; لوحة التحكم &gt; إضافة شبهة
</div>

      <Button onClick={handleLogout}
      
        
        className="hidden sm:block absolute right-4 bg-red-900 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
      >
        تسجيل الخروج
      </Button>
      <Button 
      
        
        className=" sm:hidden absolute top-3 right-4 bg-red-900 hover:bg-red-700 text-white font-bold py-1 px-1 rounded"
      >
        تسجيل الخروج
      </Button>

          </div>
      </div>
     );
}
 
export default NavbarForm;