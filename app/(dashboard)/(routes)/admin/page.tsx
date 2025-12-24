"use client";
import { UploadCloud } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useEffect, useState } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import jwt from "jsonwebtoken";
const CreationPage = () => {
  const [fileName, setFileName] = useState<string | null>(null);
  const getToken = async () => {
    const cookieStore = await cookies();
    return cookieStore.get("admin_token")?.value;
  };
  const [token, setToken] = useState<string | undefined>(undefined);

  useEffect(() => {
  getToken().then(setToken);
}, []);


  if (!token) return redirect("/admin/login");

  try {
    jwt.verify(token, process.env.JWT_SECRET || "change_this");
  } catch (err) {
    return redirect("/admin/login");
  }
  return (
    <div className="min-h-screen bg-[#f7f6f2] pb-8">
      {/* Breadcrumb */}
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
        <div className="mb-4">
          <div className="flex justify-between items-center mb-1">
            <label className="font-medium text-sm">عنوان الشبهة <span className="text-red-500">*</span></label>
          </div>
          <Input placeholder="أدخل عنوان الشبهة" className="text-right" />
        </div>

        {/* وصف الشبهة */}
        <div className="mb-4">
          <div className="flex justify-between items-center mb-1">
            <label className="font-medium text-sm">وصف الشبهة بالتفصيل <span className="text-red-500">*</span></label>
          </div>
          <Textarea rows={4} placeholder="أدخل وصفاً مفصلاً للشبهة" className="text-right" />
        </div>

        {/* الفئة */}
        <div className="mb-4">
          <div className="flex justify-between items-center mb-1">
            <label className="font-medium text-sm">الفئة <span className="text-red-500">*</span></label>
          </div>
          <Input placeholder="اختر الفئة" className="text-right" />
        </div>

        {/* صورة اختيارية */}
        <div className="mb-4">
          <div className="font-medium text-sm mb-1">أضف صورة (اختياري)</div>
          <label
            htmlFor="file-upload"
            className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg bg-[#fafafa] cursor-pointer py-8 transition hover:border-blue-400"
          >
            <UploadCloud className="text-gray-400 mb-2" size={32} />
            <span className="text-gray-500 text-sm mb-1">
              {fileName ? fileName : "انقر للتحميل أو اسحب وأفلت"}
            </span>
            <span className="text-gray-400 text-xs">SVG, PNG, JPG أو GIF</span>
            <input
              id="file-upload"
              type="file"
              accept="image/*"
              className="hidden"
              onChange={e => setFileName(e.target.files?.[0]?.name || null)}
            />
          </label>
        </div>

        {/* المصادر أو الروابط */}
        <div className="mb-4">
          <div className="font-medium text-sm mb-1">المصادر أو الروابط</div>
          <Textarea rows={2} placeholder="أدخل المصادر أو الروابط المتوفرة، كل مصدر في سطر" className="text-right" />
        </div>

        {/* وسوم/كلمات مفتاحية */}
        <div className="mb-6">
          <div className="font-medium text-sm mb-1">وسوم/كلمات مفتاحية</div>
          <Input placeholder="أدخل وسماً واضغط Enter" className="text-right" />
          {/* يمكنك إضافة منطق الوسوم لاحقاً */}
        </div>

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
  );
};

export default CreationPage;