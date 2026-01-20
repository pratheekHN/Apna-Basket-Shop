import Container from "./container";
import React from "react";
import FooterTop from "./footertop";
import Logo from "./logo";
import { SubTitle } from "./text";
import { quickLinksData, categoriesData } from "@/components/constants/data";
import Link from "next/link";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import socialLink from "./socialmedia";

const Footer = () => {
  return (
    <footer className="bg-white border-t">
      <Container>
        <FooterTop />
        <div className="py-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Logo />
            <SubTitle>
              Discover curated furniture collections at Apna Basket Shop, blending
              style and comfort to elevate your living spaces.
            </SubTitle>
            <div className="flex items-center space-x-3 mt-2">
              {socialLink.map((item) => (
                <a
                  key={item.title}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-full border text-darkColor/60 hover:border-shop_light_green hover:text-shop_light_green transition"
                  aria-label={item.title}
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>

          <div>
            <SubTitle className="text-dark font-bold">Quick Links</SubTitle>
            <ul className="space-y-3 mt-4">
              {quickLinksData?.map((item) => (
                <li key={item?.title}>
                  <Link
                    href={item?.href}
                    className="hover:text-shop_light_green hoverEffect font-medium"
                  >
                    {item?.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <SubTitle className="text-dark font-bold">Categories</SubTitle>
            <ul className="space-y-3 mt-4">
              {categoriesData?.map((item) => (
                <li key={item?.title}>
                  <Link
                    href={`/category/${item?.href}`}
                    className="hover:text-shop_light_green hoverEffect font-medium"
                  >
                    {item?.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <SubTitle className="text-dark font-bold">Newsletter</SubTitle>
            <SubTitle className="text-gray -600 font-normal">
              Subscribe to our newsletter to receive updates and exclusive
              offers
            </SubTitle>
            <form className="space-y-3">
              <Input placeholder="Enter your email" type="email" required />
              <Button className="w-full">Subscribe</Button>
            </form>
          </div>
        </div>

        <div className="py-6 border-t text-center text-sm text-gray-600">
          <div>
            © {new Date().getFullYear()} <Logo className="text-sm" />. All
            rights reserved.
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;