"use client";

import React from "react";
import { useUser, UserButton } from "@clerk/nextjs";
import Signin from "./signin";

const UserArea = () => {
  const { user } = useUser();

  return (
    <>
      {user ? <UserButton /> : <Signin />}
    </>
  );
};

export default UserArea;
