'use client";'

import { Input } from "@/components/ui/input";

const CategoryForm = () => {
    return (
          <div className="mb-4">
          <div className="flex justify-between items-center mb-1">
            <label className="font-medium text-sm">الفئة <span className="text-red-500">*</span></label>
          </div>
          <Input placeholder="اختر الفئة" className="text-right" />
        </div>

      );
}
 
export default CategoryForm;