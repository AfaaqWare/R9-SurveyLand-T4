import {PrivacyTopSectionAtoms} from "@/modules/guest/components/atoms/privacy-top-section";
import {ShieldCheck} from "lucide-react";

 export function PrivacyTopSectionMolecules() {
    return (
        <div className=" flex flex-col justify-center     absloute items-center">
            <PrivacyTopSectionAtoms>
                المستند القانوني
            </PrivacyTopSectionAtoms>
            <div className='title text-center  '>
                <h1 className="font-bold text-4xl py-4 text-white">سياسة الخصوصية </h1>
                <p className="text-white font-bold">نحن ملتزمون بحماية خصوصيتك وبياناتك الشخصية. تعرّف على كيفية جمع معلوماتك <br/> واستخدامها وحمايتها</p>
                <p className="text-[var(--gold-dark)] py-8">آخر تحديث: يناير 2026</p>
            </div>

    </div>


    )
}


 export  function PrivacyCommitmentCard() {
    return (
        <div className="
            flex flex-col items-center
            gap-[16px]
            rounded-[12px]
            bg-[var(--gold-light)]
            px-[24px] py-[32px]
            text-center
        ">

            <div className="flex items-center justify-center gap-[12px]">
                <ShieldCheck
                    size={24}
                    className="text-[var(--gold-dark)]"
                />

                <h3 className="
                    text-[18px] font-bold
                    text-[var(--blue-dark)]
                    font-heading
                ">
                    التزامنا بخصوصيتك
                </h3>
            </div>

            <p className="
                max-w-[600px]
                text-[14px]
                leading-[1.8]
                text-[var(--color-text-secondary)]
                font-sans
            ">
                خصوصيتك ليست مجرد التزام قانوني، بالنسبة لنا، هي مبدأ
                أساسي في طريقة عملنا. لا نبيع بياناتك ولا نشاركها إلا
                في الحالات المذكورة صراحة في هذه السياسة.
            </p>

        </div>
    );
}

