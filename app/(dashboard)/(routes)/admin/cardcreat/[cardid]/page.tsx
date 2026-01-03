
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import DescriptionForm from "./(components)/descriptionForm";
import ImageForm from "./(components)/imageForm";
import LinkAndSoursesForm from "./(components)/LinksAndSoursesForm";
import NavbarForm from "./(components)/Navbar";
import TittleForm from "./(components)/tittleform";
import CardCategorySelect from "./(components)/categoryForm";
import { getPrismaClient } from "@/lib/db";
import Actionform from "./(components)/actionform";
export default async function CreationPage({ params }: { params: { cardid: string } }) {




  const card = await getPrismaClient().card.findUnique({ where: { cardid: params.cardid } });
  const { cardid } = params;
  const token = (await cookies()).get("admin_session");
  if (!token) return redirect("/admin/login");
 
  const requiredFields = [
    card?.tittle,
    card?.description,
    card?.imageUrl,

  ];

  const totalFields = requiredFields.length;
  const completedFields = requiredFields.filter(Boolean).length;
  const completionText = `(${completedFields}/${totalFields})`;
  const isComplete = requiredFields.every(Boolean);
  return (
    <div className="min-h-screen bg-[#f7f6f2] pb-8">

     <div>
           <NavbarForm/>

      {/* Title */}
      <div className="mt-6 mb-2 text-center">
        <h1 className="text-2xl font-bold mb-1">إضافة شبهة جديدة</h1>
        <p className="text-gray-500 text-sm">
          املأ النموذج لتوثيق الشبهة ومراجعتها.
          {completionText}
        </p>
      </div>

      {/* Form */}
      <div className="max-w-3xl mx-auto bg-white rounded-lg shadow p-4 md:p-8 mt-4">
        {/* عنوان الشبهة */}
       <TittleForm  cardid={cardid}
  initialTittle={card?.tittle}
       />

        {/* وصف الشبهة */}
        <DescriptionForm cardid={cardid}
        initialDescription={card?.description}/>

        {/* الفئة */}
        <CardCategorySelect
  cardid={cardid}
  initialCategoryId={card?.categoryId}
/>

        {/* صورة اختيارية */}
        <ImageForm
           cardid={cardid}
  initialImage={card?.imageUrl}
        />

        {/* المصادر أو الروابط */}
       <LinkAndSoursesForm
       cardid={cardid}
  initiallinkes={card?.linkes}
       
       />

        {/* أزرار */}
        <Actionform 
        cardid={cardid}
        isComplete={isComplete} 
        isPublished={card?.isPublished}
          />
      </div>

      {/* Footer */}
      <div className="text-center text-gray-400 text-xs mt-8">
        © 2025 جميع الحقوق محفوظة تعلم الدعوة
      </div>
        </div>
     
    </div>
  );
};

