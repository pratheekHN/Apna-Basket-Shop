"use client";
import React, { FC, useRef, useEffect } from 'react'
import Logo from './logo'
import { X } from 'lucide-react'
import Link from 'next/link'
import { headerData } from '@/components/constants/data'
import socialLink from './socialmedia'

interface SidebarProps {
  isopen: boolean
  onClose: () => void
}

const sidemenu: FC<SidebarProps> = ({ isopen, onClose }) => {
  const sidebarRef = useRef<HTMLDivElement>(null)

  // Close sidebar if clicked outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        sidebarRef.current &&
        !sidebarRef.current.contains(event.target as Node)
      ) {
        onClose()
      }
    }

    if (isopen) {
      document.addEventListener('mousedown', handleClickOutside)
    } else {
      document.removeEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isopen, onClose])

  return (
    <div
      className={`fixed inset-y-0 h-screen left-0 z-50 w-full bg-black/50 text-white/80 shadow-xl transition-transform duration-300 ${
        isopen ? 'translate-x-0' : '-translate-x-full'
      }`}
    >
      <div
        ref={sidebarRef}
        className="min-w-72 max-w-96 bg-black h-screen p-10 border-r border-r-shop-light-green flex flex-col gap-6"
      >
        <div className="flex items-center justify-between gap-5">
          <Logo className="text-white" spanDesign="group-hover:text-white" />
          <button
            onClick={onClose}
            className="hover:text-shop-light-green hoverEffect"
          >
            <X />
          </button>
        </div>

        <div className="flex flex-col space-y-3.5 font-semibold tracking-wide">
          {headerData?.map((item) => (
            <Link
              href={item?.href}
              key={item?.title}
              className="hover:text-shop_light_green hoverEffect"
            >
              {item?.title}
            </Link>
          ))}
          <div className="flex gap-4">
            {socialLink?.map((item) => (
              <a
                href={item?.href}
                key={item?.title}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-shop-light-green hoverEffect"
              >
                {item?.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default sidemenu
