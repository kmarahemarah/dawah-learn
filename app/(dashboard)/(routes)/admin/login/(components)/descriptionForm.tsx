'use client";'
import { Textarea } from "@/components/ui/textarea";
const DescriptionForm = () => {
    return (
           <div className="mb-4">
          <div className="flex justify-between items-center mb-1">
            <label className="font-medium text-sm">وصف الشبهة بالتفصيل <span className="text-red-500">*</span></label>
          </div>
          <Textarea rows={4} placeholder="أدخل وصفاً مفصلاً للشبهة" className="text-right" />
        </div>
      );
}
 
export default DescriptionForm;