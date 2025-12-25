'use client';

import { UploadCloud } from "lucide-react";
import { useState } from "react";


const ImageForm = () => {
  const [fileName, setFileName] = useState<string | null>(null);
    
    return (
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

      );
}
 
export default ImageForm;