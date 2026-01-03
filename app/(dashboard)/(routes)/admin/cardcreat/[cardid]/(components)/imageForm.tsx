'use client';

import { UploadCloud } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";
import axios from "axios";
import { useRouter } from "next/navigation";

type Props = {
  cardid: string;
  initialImage?: string; // لو فيه صورة موجودة
};

const ImageForm = ({ cardid, initialImage }: Props) => {
  const [fileName, setFileName] = useState<string | null>(null);
  const [preview, setPreview] = useState<string | null>(initialImage || null);
  const [loading, setLoading] = useState(false);
const router=useRouter();
  const handleUpload = async (file: File) => {
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("upload_preset", "unsigned_upload"); // preset من Cloudinary

      const res = await fetch(
        `https://api.cloudinary.com/v1_1/dyzgzcago/image/upload`,
        { method: "POST", body: formData }
      );
      const data = await res.json();

      setPreview(data.secure_url); // preview مباشر
      setFileName(file.name);

      // حفظ URL في DB
      await axios.patch(`/api/admin/${cardid}`, { imageUrl: data.secure_url });

      toast.success("Image uploaded!");
      router.refresh();
    } catch (err) {
      console.log(err);
      toast.error("Upload failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mb-4">
      <div className="font-medium text-sm mb-1">أضف صورة</div>

      <label
        htmlFor="file-upload"
        className={`flex flex-col items-center justify-center border-2 border-dashed rounded-lg cursor-pointer py-8 transition hover:border-blue-400 ${
          loading ? "bg-gray-100 cursor-not-allowed" : "bg-[#fafafa]"
        }`}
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
          disabled={loading}
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (!file) return;
            handleUpload(file);
          }}
        />
      </label>

      {preview && (
        <div className="mt-4">
          <img src={preview} alt="Preview" className="w-40 h-40 object-cover rounded-md" />
        </div>
      )}

      {loading && <p className="text-xs text-blue-500 mt-2">Uploading...</p>}
    </div>
  );
};

export default ImageForm;
