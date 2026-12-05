import Image from "next/image";
import Logo from "@/assets/images/logo1.png";

function NavLogo() {
  return (
    <div className="flex items-center gap-1 md:gap-2 lg:gap-4 pl-6 xl:min-w-sm">
      <Image src={Logo} alt="" width={47} height={39} />
      <h1 className=" text-sm sm:text-2xl font-bold">عقار رود</h1>
    </div>
  );
}

export default NavLogo;
