'use client";'
import { Input } from "@/components/ui/input";
const NameForm = () => {
    
    return (
             <div className="mb-4">
          <div className="flex justify-between items-center mb-1">
            <label className="font-medium text-sm">عنوان الشبهة <span className="text-red-500">*</span></label>
          </div>
          <Input placeholder="أدخل عنوان الشبهة" className="text-right" />
        </div>
      );
}
 
export default NameForm;