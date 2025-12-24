import { Button } from "@/components/ui/button";
import { Box, Shield, Users, BookOpen } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen ">
                                                      {/* Navbar */}
      <div className="flex flex-col md:flex-row items-center h-auto md:h-20 px-4 md:px-8 space-y-4 md:space-y-0 md:space-x-8 justify-between">
        <div className="flex items-center gap-2 text-2xl md:text-3xl font-bold">
          <Box /> تعلم الدعوة
        </div>
        <div className="flex flex-wrap gap-4 md:gap-8 text-base md:text-xl font-medium justify-center">
          <div>الرئيسية</div>
          <div>الشبهات</div>
          <div>الفرقة</div>
          <div>خريطة الفقه</div>
        </div>
        <div className="flex gap-2 md:gap-4 w-full md:w-auto justify-center md:justify-end">
          <Button className="bg-black text-white px-4 md:px-6 py-2 rounded font-bold">
            تواصل معنا
          </Button>
          <Button className="bg-black text-white px-4 md:px-6 py-2 rounded font-bold">
            اضف شبهة
          </Button>
        </div>
      </div>
                                                   {/* Navbar */}

                                                {/* Hero Section */}
      <div className="flex flex-col items-center mt-10 md:mt-16 px-4">
        <h1 className="text-3xl md:text-5xl font-extrabold text-black text-center mb-4 md:mb-6 leading-tight">
          تعلم الدعوة — مرجع خاص للشبهات وأجوبتها
        </h1>
        <p className="text-base md:text-lg text-gray-700 text-center mb-6 md:mb-8 max-w-xl md:max-w-2xl">
          اكتشف الحقيقة وتعلم كيفية الرد على الشبهات المختلفة التي تواجه المسلمين ونشكك في إيمانهم.
        </p>
        <div className="flex flex-col sm:flex-row gap-2 mb-8 md:mb-12 w-full max-w-md">
          <input
            type="text"
            placeholder="ابحث عن شبهة..."
            className="px-4 py-2 rounded border border-gray-300 w-full text-right"
          />
          <button className="bg-black text-white px-4 md:px-6 py-2 rounded font-bold w-full sm:w-auto">
            ابدأ البحث الآن
          </button>
        </div>
      </div>
                                       {/* Hero Section */}

                                      {/* Features Section */}
      <div className=" bg-[#8971510f] flex max-w-10xl items-center pt-15 mx-auto mt-10 md:mt-0 px-4">
        <div className=" mb-10 top-8  justify-center text-center p-10 rounded-lg ">

        
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-6 md:mb-10">
          لماذا "تعلم الدعوة؟"
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3  gap-6 md:gap-8 text-center">
          <div className=" rounded-lg p-6 shadow-md">
            <Shield className="mx-auto mb-4" size={32}  />
            <h3 className="font-bold text-lg md:text-xl mb-2">المصدر الموثوق</h3>
            <p className="text-gray-700 text-sm md:text-base">
              نقدم لكم إجابات مدعومة بأدلة من القرآن والسنة ومصادر العلماء الموثوقين.
            </p>
          </div>
          <div className="rounded-lg p-6 shadow-md">
            <BookOpen className="mx-auto mb-4" size={32}  />
            <h3 className="font-bold text-lg md:text-xl  mb-2">المعرفة الشاملة</h3>
            <p className="text-gray-700 text-sm md:text-base">
              تصنيف واسع للشبهات في العقيدة والتاريخ والتشريع وتوضيح الحقائق.
            </p>
          </div>
          <div className="rounded-lg p-6 shadow-md">
            <Users className="mx-auto mb-4 " size={32}  />
            <h3 className="font-bold text-lg md:text-xl mb-2">المجتمع المتخصص</h3>
            <p className="text-gray-700 text-sm md:text-base">
              فريق من الباحثين والعلماء المتخصصين في الرد على الشبهات وتوضيح الحقائق.
            </p>
          </div>
        </div>
        </div>
      </div>                                 
                                        
                                         {/* Features Section */}
     
                                      {/* Features Section2 */}
<div className=" w-full py-12 px-4">
 {/* كيف تعمل المنصة */}
  <h2 className="text-2xl md:text-3xl font-bold text-center mb-10">
    كيف تعمل المنصة
  </h2>
  <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-16">
    <div className="flex flex-col items-center text-center">
      <div className="border-2 border-blue-400 rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold mb-4 bg-white">
        1
      </div>
      <h3 className="font-bold text-lg mb-2">البحث والاستفسار</h3>
      <p className="text-gray-700 text-sm md:text-base">
        ابحث عن الشبهة التي تواجهك باستخدام كلمات مفتاحية دقيقة.
      </p>
    </div>
    <div className="flex flex-col items-center text-center">
      <div className="border-2 border-blue-400 rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold mb-4 bg-white">
        2
      </div>
      <h3 className="font-bold text-lg mb-2">اقرأ الجواب المفصل</h3>
      <p className="text-gray-700 text-sm md:text-base">
        احصل على رد علمي موثق يوضح الحقائق وينزل اللبس.
      </p>
    </div>
    <div className="flex flex-col items-center text-center">
      <div className="border-2 border-blue-400 rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold mb-4 bg-white">
        3
      </div>
      <h3 className="font-bold text-lg mb-2">شارك وساهم</h3>
      <p className="text-gray-700 text-sm md:text-base">
        إذا لم تجد إجابة أضف الشبهة ليقوم فريقنا بالبحث والرد عليها.
      </p>
    </div>
  </div>
                                      {/* Features Section2 */}

                                    {/* التصنيف حسب الأقسام */}
  <div className="bg-[#8971510f] w-full py-10 px-2 md:px-8 rounded-lg">
    <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">
      التصنيف حسب الأقسام
    </h2>
    <div className="flex flex-wrap justify-center gap-4 mb-10">
      <button className="bg-white px-4 py-2 rounded shadow text-base font-semibold">المسيحيون</button>
      <button className="bg-white px-4 py-2 rounded shadow text-base font-semibold">الشيعة</button>
      <button className="bg-white px-4 py-2 rounded shadow text-base font-semibold">العلمانيين</button>
      <button className="bg-white px-4 py-2 rounded shadow text-base font-semibold">الملحدون</button>
      <button className="bg-white px-4 py-2 rounded shadow text-base font-semibold">أخرى</button>
    </div>
    {/* Cards Placeholder */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div className="bg-[#dbe7dd] h-48 rounded-lg shadow flex flex-col justify-end p-4">
        {/* محتوى الكارت من الباك اند */}
      </div>
      <div className="bg-[#eae7d6] h-48 rounded-lg shadow flex flex-col justify-end p-4">
        {/* محتوى الكارت من الباك اند */}
      </div>
      <div className="bg-[#f5f5e6] h-48 rounded-lg shadow flex flex-col justify-end p-4">
        {/* محتوى الكارت من الباك اند */}
      </div>
    </div>
  </div>
                            {/* التصنيف حسب الأقسام */}

                              {/* Footer Section */}
<div className=" w-full border-t  pt-10 pb-4 px-4">
  <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 text-center md:text-right">
    {/* About */}
    <div>
      <h3 className="font-bold text-lg mb-2">تعلم الدعوة</h3>
      <p className="text-gray-700 text-sm md:text-base">
        مصدر موثوق لفهم الشبهات والرد عليها بأدلة علمية وعقيدة صحيحة
      </p>
      <div className="flex justify-center md:justify-start gap-3 mt-4">
        {/* Social icons placeholders */}
        <span className="bg-white rounded-full p-2 shadow"><i className="fa fa-facebook"></i></span>
        <span className="bg-white rounded-full p-2 shadow"><i className="fa fa-twitter"></i></span>
        <span className="bg-white rounded-full p-2 shadow"><i className="fa fa-instagram"></i></span>
      </div>
    </div>
    {/* Quick Links */}
    <div>
      <h3 className="font-bold text-lg mb-2">روابط سريعة</h3>
      <ul className="text-gray-700 text-sm md:text-base space-y-2">
        <li>عن المنصة</li>
        <li>أقسام الشبهات</li>
        <li>فريق العمل</li>
        <li>الأسئلة الشائعة</li>
      </ul>
    </div>
    {/* Contribution */}
    <div>
      <h3 className="font-bold text-lg mb-2">المساهمة</h3>
      <ul className="text-gray-700 text-sm md:text-base space-y-2">
        <li>أضف شبهة</li>
        <li>اقترح تحسينًا</li>
        <li>ادعمنا</li>z
      </ul>
    </div>
    {/* Contact */}
    <div>
      <h3 className="font-bold text-lg mb-2">تواصل معنا</h3>
      <p className="text-gray-700 text-sm md:text-base mb-2">contact@taallum.com</p>
      <p className="text-gray-700 text-sm md:text-base">فريقنا مستعد للإجابة على استفساراتكم</p>
    </div>
  </div>
  <div className="text-center text-gray-500 text-xs mt-8">
    جميع الحقوق محفوظة © 2025 تعلم الدعوة
  </div>
</div>
                       {/* Footer Section */}
</div>
    </div>
  );
}