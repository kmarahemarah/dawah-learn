'use client";'
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
const LinkAndSoursesForm = () => {
    return (
              <div className="mb-4">
          <div className="font-medium text-sm mb-1">المصادر أو الروابط</div>
          <Textarea rows={2} placeholder="أدخل المصادر أو الروابط المتوفرة، كل مصدر في سطر" className="text-right" />
        </div>
      );
}
 
export default LinkAndSoursesForm;