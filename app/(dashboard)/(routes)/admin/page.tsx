
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import NameForm from "./login/(components)/nameform";
import DescriptionForm from "./login/(components)/descriptionForm";
import CategoryForm from "./login/(components)/categoryForm";
import ImageForm from "./login/(components)/imageForm";
import LinkAndSoursesForm from "./login/(components)/LinksAndSoursesForm";
import { Button } from "@/components/ui/button";
export default async function  CreationPage () {
   const token = (await cookies()).get("admin_session");

   const handleLogout = async (e: React.FormEvent) => {
    e.preventDefault();
    try{
    const res= await fetch("/api/admin/logout", {
      method: "DELETE",
    });
    if (res.ok) {
      redirect("/admin/login");
    }
  }catch(err){
    console.error("Logout failed", err);
  };}

  if (!token) return redirect("/admin/login");
 
  return (
    <div className="min-h-screen bg-[#f7f6f2] pb-8">

     <div>
             <div className="w-full border-b bg-white py-2 text-center text-sm text-gray-700">
        إضافة شبهة جديدة
        <div className="text-xs text-gray-500 mt-1">
          الرئيسية &gt; لوحة التحكم &gt; إضافة شبهة
        </div>
      </div>

      {/* Title */}
      <div className="mt-6 mb-2 text-center">
        <h1 className="text-2xl font-bold mb-1">إضافة شبهة جديدة</h1>
        <p className="text-gray-500 text-sm">
          املأ النموذج لتوثيق الشبهة ومراجعتها.
        </p>
      </div>

      {/* Form */}
      <div className="max-w-3xl mx-auto bg-white rounded-lg shadow p-4 md:p-8 mt-4">
        {/* عنوان الشبهة */}
       <NameForm />

        {/* وصف الشبهة */}
        <DescriptionForm/>

        {/* الفئة */}
        <CategoryForm/>
        {/* صورة اختيارية */}
        <ImageForm/>

        {/* المصادر أو الروابط */}
       <LinkAndSoursesForm/>

        {/* أزرار */}
        <div className="flex flex-col md:flex-row gap-3">
          <Button className="bg-[#6d7b52] hover:bg-[#5a6842] text-white w-full md:w-auto font-bold py-2 rounded">
            إرسال الشبهة
          </Button>
          <Button variant="outline" className="w-full md:w-auto font-bold py-2 rounded">
            مسح الحقول
          </Button>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center text-gray-400 text-xs mt-8">
        © 2025 جميع الحقوق محفوظة تعلم الدعوة
      </div>
        </div>
     
    </div>
  );
};

