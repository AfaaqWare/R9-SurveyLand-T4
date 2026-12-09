import React from "react";
import { ContactData } from "../../utils/data";
import { Button } from "@/shared/components/ui/button";

export default function ContactForm() {
  return (
    <div className="flex items-center justify-center  my-4 p-4">
      <div className="flex w-full md:w-3xl text-black p-4">
        <form action="" className="flex flex-col gap-6 w-full ">
          <h1 className="font-bold text-[18px] my-5">أرسل لنا رسالة</h1>
          <div className="grid grid-cols-2 w-full gap-6">
            {/* Name */}
            <div className="flex flex-col gap-2">
              <label htmlFor="" className="font-bold">
                الأسم الكامل
              </label>
              <input
                type="text"
                className="bg-[#e9cd7133] rounded-sm h-[30] outline-none"
              />
            </div>
            {/* Phone */}
            <div className="flex flex-col gap-2">
              <label htmlFor="" className="font-bold">
                {" "}
                رقم الهاتف
              </label>
              <input
                type="text"
                className="bg-[#e9cd7133] rounded-sm h-[30] outline-none"
              />
            </div>
          </div>
          {/* Email */}
          <div className="flex flex-col w-full gap-2 ">
            <label htmlFor="" className="font-bold">
              البريد الإلكتروني
            </label>
            <input
              type="text"
              className="bg-[#e9cd7133] min-w-full h-[30] outline-none"
            />
          </div>
          {/* Message */}
          <div>
            <div className="flex flex-col my-4">
              <div className="grid grid-cols-2  md:grid-cols-3 gap-2 lg:flex lg:gap-5 justify-items-center">
                {ContactData.map((item) => (
                  <div
                    key={item}
                    className="bg-[#e9cd7133] min-w-[130] md:min-w-[70] text-center rounded-2xl py-2 px-6 hover:scale-110 transition-all duration-200"
                  >
                    <a href="">{item}</a>
                  </div>
                ))}
              </div>
              <label htmlFor="" className="font-bold mt-6">
                الرسالة
              </label>
              <textarea
                placeholder=""
                className="bg-[#e9cd7133] h-40 rounded-md mt-2 outline-none"
              />
            </div>
          </div>
          <Button className="w-[120] bg-[#E0E2E7] m-auto text-[18px] p-4 font-bold hover:bg-[#c5cde2] hover:scale-110">
            {" "}
            نشر الإعلان
          </Button>
        </form>
      </div>
    </div>
  );
}
