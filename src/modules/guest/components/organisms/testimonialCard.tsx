import React from "react";
import Paragraph from "./../atoms/paragraph";
import avatar1 from "../../../../assets/images/avatar1.png.jpg";
import avatar2 from "../../../../assets/images/avatar2.png.jpg";
import avatar3 from "../../../../assets/images/avatar3.png.jpg";
import Image from "next/image";

const cards = [
  {
    id: 1,
    avatar: avatar1,
    rating: 5,
    name: "احمد محمد ",
    content: "أعجبني قسم المقترحات—حفظت قائمة وتابعت معها حتى المعاينة.",
  },
  {
    id: 2,
    avatar: avatar2,
    rating: 5,
    name: "عبدالله احمد",
    content: "أعجبني قسم المقترحات—حفظت قائمة وتابعت معها حتى المعاينة.",
  },
  {
    id: 3,
    avatar: avatar3,
    rating: 5,
    name: "عزه الوشاحي",
    content: "أعجبني قسم المقترحات—حفظت قائمة وتابعت معها حتى المعاينة.",
  },
];

export default function TestimonialCard() {
  return (
    <div className="flex m-[16px] items-center justify-center gap-[36px] ">
      {cards.map((card) => (
        <div
          className="card p-4 border-1 border-[#B9A666] rounded-[5px]"
          key={card.id}
        >
          <div className="flex gap-[12px] items-center mb-[12px]">
            <Image
              src={card.avatar}
              alt={`Avatar ${card.id}`}
              className="rounded-full w-[32px] h-[32px]"
            />
            <div>
              <h3>{card.name}</h3>
              {[...Array(card.rating)].map((_, i) => (
                <i className="fa-solid fa-star text-[#A88B26] text-[12px] "></i>
              ))}
            </div>
          </div>
          <Paragraph>{card.content}</Paragraph>
        </div>
      ))}
    </div>
  );
}
