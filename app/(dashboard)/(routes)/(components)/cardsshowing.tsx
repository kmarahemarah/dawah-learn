'use client';

import { useState } from "react";

type card={
    cardid:string,
    imageUrl:string,
    categoryId:string | null,
    tittle:string,
    description:string,
}
type Category={
     id  :  string ,
  name : string
}
type CardsShowingProps={
    cards:card[],
    Category:Category[]
}
const CardsShowing = ({cards,Category}:CardsShowingProps) => {
    const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
    const filteredCards = selectedCategoryId
  ? cards.filter(card => card.categoryId === selectedCategoryId)
  : cards;

    return ( 
        <div className="bg-[#8971510f] w-full py-10 px-2 md:px-8 rounded-lg">
    <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">
      التصنيف حسب الأقسام
    </h2>
    <div className="flex flex-wrap justify-center gap-4 mb-10">
 <button
    onClick={() => setSelectedCategoryId(null)}
    className={`px-4 py-2 rounded shadow font-semibold
      ${selectedCategoryId === null ? "bg-black text-white" : "bg-white"}
    `}
  >
    الكل
  </button>
       {Category.map((category) => (
    <button
      key={category.id}
      onClick={() => setSelectedCategoryId(category.id)}
      className={`px-4 py-2 rounded shadow font-semibold
        ${
          selectedCategoryId === category.id
            ? "bg-black text-white"
            : "bg-white"
        }
      `}
    >
      {category.name}
    </button>
  ))}
      
    </div>
    {/* Cards Placeholder */}
   <div className="grid grid-cols-3 gap-6">

  {filteredCards.map((card) => (
    <div
      key={card.cardid}
      className="w-[320px] bg-[#f7f3eb] rounded-xl shadow-sm overflow-hidden"
    >

      {/* Image */}
     <div className="h-[180px] w-full">
  <img
    src={(card.imageUrl) ? card.imageUrl : "/defaultcardimage.jpg"}
    alt={card.tittle}
    className="w-full h-full object-cover"
  />
</div>


      {/* Content */}
      <div className="p-5 text-center space-y-3">
        <h3 className="font-bold text-lg text-gray-800">
          {card.tittle}
        </h3>

        <p className="text-sm text-gray-600">
          {card.description}
        </p>

        <a href="#" className="text-sm font-medium hover:underline">
          اقرأ المزيد
        </a>
      </div>

    </div>
  ))}

</div>

  </div>
     );
}
 
export default CardsShowing;