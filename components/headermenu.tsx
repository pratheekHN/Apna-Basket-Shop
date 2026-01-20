"use client";
import { headerData } from '@/components/constants/data'
import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const HeaderMenu = () => {
    const pathname = usePathname();
  return (
    <div className="hidden md:inline-flex w-1/3 items-center gap-6 text-sm capitalize font-normal text-light">
        {headerData?.map((item)=>(
            <Link key={item?.title} href={item?.href} className={`hover:text-shop_light_green transition-colors relative group ${ pathname === item?.href ? 'text-shop_light_green' : ''}`}>
                {item?.title}
                <span className={`absolute bottom-0 left-0 h-0.5 bg-shop_light_green transition-all ${ pathname === item?.href ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
                </Link>
        ))}
    </div>
  )
}

export default HeaderMenu
