import React from "react";
import Container from "@/components/container";
import Logo from "@/components/logo";
import HeaderMenu from "@/components/headermenu";
import Searchbar from "@/components/searchbar";
import Cartion from "@/components/carticon";
import Favourite from "@/components/favouritbutton";
import Signin from "@/components/signin";
import Mobilemenu from "@/components/mobilemenu";
import UserArea from "@/components/userarea";

const Header = () => {
  return (
    <header className="bg-white py-5">
      <Container className="flex items-center justify-between text-light">
        <div className="w-auto md:w-1/3 flex items-center justify-start gap-2.5 md:gap-0">
          <Mobilemenu />
          <Logo />
        </div>
        <HeaderMenu />
        <div className="w-auto md:w-1/3 flex items-center justify-end gap-5">
          <Searchbar />
          <Cartion />
          <Favourite />
          <UserArea />
        </div>
      </Container>
    </header>
  );
};

export default Header;


