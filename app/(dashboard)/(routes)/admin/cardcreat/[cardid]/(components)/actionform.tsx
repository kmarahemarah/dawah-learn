"use client";
import { ConfirmModalDanger } from "@/components/modals/confirm-dangerous";
import { ConfirmModalgood } from "@/components/modals/confirm-modal-goodthing";
import { Button } from "@/components/ui/button";
import { Trash } from "lucide-react";
import { useRouter } from "next/navigation";
import { title } from "process";
interface ActionformProps {
    isComplete: boolean;
cardid: string;
isPublished?: boolean;
}
const Actionform = ({isComplete,cardid,isPublished}: ActionformProps) => {
    const router=useRouter();
    const Onclicksubmit = async () => {
        try {
          if(isPublished===false){
          const res=  await fetch(`/api/admin/${cardid}`, {
              method: 'PATCH',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({ isPublished: true }),})
              router.refresh();
          }if(isPublished===true){
        const res =     await fetch(`/api/admin/${cardid}`, {
              method: 'PATCH',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({ isPublished: false }),})
                router.refresh();
            
          }
          
                  ;} catch (error) {
          console.log('Error submitting the card:', error);
        }
           }

           const onclickdelete=async()=>{
            try {
               const res=  await fetch(`/api/admin/${cardid}`, {
              method: 'PATCH',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({ 
                
                isPublished: false,
            tittle: "", description: "", imageUrl: "", linkes: ""
            }),})
                }
                
                catch (error) {
                    console.log('Error deleting the card:', error);
                }
                router.refresh();
            
            }


    return ( 
        <div className="flex flex-col md:flex-row gap-3">
            <ConfirmModalgood onConfirm={Onclicksubmit}>


          <Button disabled={!isComplete} className="bg-[#6d7b52] hover:bg-[#5a6842] text-white w-full md:w-auto font-bold py-2 rounded">
            إرسال الشبهة
          </Button>
            </ConfirmModalgood>

           <ConfirmModalDanger  onConfirm={onclickdelete}>
        <Button >
         مسح الحقول   <Trash />
        </Button>
        </ConfirmModalDanger>
         
       {!isPublished && (
            <p className="text-red-500 mt-2">الشبهة غير منشورة بعد. اضغط على "إرسال الشبهة" لنشرها.</p>
      )}
        {isPublished && (
            <p className="text-green-500 mt-2">الشبهة منشورة حالياً.</p>
      )}

        </div>
     );
}
 
export default Actionform;