"use client";

import { useEffect, useState } from "react";

type Category = {
  id: string;
  name: string;
};

type Props = {
  cardid: string;
  initialCategoryId?: string | null;
};

export default function CardCategorySelect({
  cardid,
  initialCategoryId,
}: Props) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [value, setValue] = useState<string>(initialCategoryId ?? "");//initialCategoryId is the one that comes from the database and make the title shown the same as the database
  const [loading, setLoading] = useState(false);

  // 1️⃣ تحميل الـ categories
  useEffect(() => {
    async function loadCategories() {
      const res = await fetch("/api/admin/category");
      const data = await res.json();
      setCategories(data);
    }

    loadCategories();
  }, []);

  // 2️⃣ ربط الكارد بالـ كاتيجور واي سيليكت بيحصل بينضاف في الداتا بيز
  async function assignCategory(categoryId: string) {
    setLoading(true);

    await fetch(`/api/admin/${cardid}/category`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ categoryId }),
    });

    setLoading(false);
  }

  // 3️⃣ إنشاء category جديدة + ربطها بالكارد
  async function createCategory() {
    const name = prompt("Enter category name:");
    if (!name) return;

    setLoading(true);

    // create category
    const res = await fetch("/api/admin/category", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name }),
    });

    const newCategory: Category = await res.json();

    // تحديث الـ state على طول لما نضيف كاتيجوري جديدة
    setCategories((prev) => [...prev, newCategory]);
    setValue(newCategory.id);

    // ربطها بالكارد
    await assignCategory(newCategory.id);

    setLoading(false);
  }

  // 4️⃣ التعامل مع التغيير
  async function handleChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const selected = e.target.value;

    if (selected === "create") {
      await createCategory();
      return;
    }

    setValue(selected);
    await assignCategory(selected);
  }

  return (
   <div className="flex flex-col gap-3 max-w-xs mt-5">
  <label
    htmlFor="category-select"
    className="text-sm font-semibold mb-1"
  >
    Choose your category
  </label>

  <select
    id="category-select"
        value={value}
    onChange={handleChange}
    disabled={loading}
    className={`px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${
      loading ? "bg-gray-100 cursor-not-allowed" : "bg-white"
    }`}
  >
    <option value="create">➕ Create new category</option>

    {categories.map((e) => (
      <option key={e.id} value={e.id}>
        {e.name}
      </option>
    ))}
  </select>

  {loading && (
    <span className="text-xs text-blue-500">Saving...</span>
  )}
</div>

  );
}
