import {ShoppingBag } from 'lucide-react'
import React from 'react'
import Link from 'next/link'

const carticon = () => {
  return (
    <Link href={'/cart'} className='group relative'>
      <ShoppingBag  className='w-5 h-5 hover:text-shop-light-green hover:Effect'/>
      <span className='absolute -top-1 -right-1 bg-shop-dark-green text-white h-3.5 w-3.5 rounded-full text-xs font-semibold flex items-center justify-center'>0</span>
    </Link>
  )
}

export default carticon
