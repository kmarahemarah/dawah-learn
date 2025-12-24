
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Admiinform from "./login/(components)/admin";
const  CreationPage = async () => {
   const token = (await cookies()).get("admin_session");


  if (!token) return redirect("/admin/login");
 
  return (
    <div className="min-h-screen bg-[#f7f6f2] pb-8">
   <Admiinform />
     
    </div>
  );
};

export default CreationPage;