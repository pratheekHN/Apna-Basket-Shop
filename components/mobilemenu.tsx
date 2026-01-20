"use client";
import { useState } from 'react';
import { AlignLeft } from 'lucide-react'
import React from 'react'
import Sidemenu from './sidemenu';



const mobilemenu = () => {
const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <>
    <button onClick={()=> setIsSidebarOpen(!isSidebarOpen)}>
      <AlignLeft  className='hover:text-dark hoverEffet md:hidden hover:cursor-pointer '/>
    </button>
    <div className='md:hidden'>
        <Sidemenu 
        isopen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        />
    </div>
    </>
  )
}

export default mobilemenu
