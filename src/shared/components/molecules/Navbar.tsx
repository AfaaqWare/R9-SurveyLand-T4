import React from "react";
import NavLogo from "../../../modules/guest/components/atoms/NavLogo";
import Login from "../../../modules/guest/components/atoms/Login";
import NavContent from "../../../modules/guest/components/atoms/NavContent";

function Navbar() {
  return (
    <header className="bg-white w-full px-2">
      <div className="mx-auto flex h-16 items-center  px-4 sm:px-6 lg:px-20">
        <NavLogo />
        <NavContent />
        <Login />
      </div>
    </header>
  );
}

export default Navbar;
