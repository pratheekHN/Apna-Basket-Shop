import React from 'react'
import { Title } from './text'
import Link from 'next/link'
import Image from "next/image";

const homebanner = () => {
  return (
    <div className='py-16 md:py-0 bg-shop_light_pink rounded-lg px-20 lg:px-24 flex items-center justify-between'>
      <div>
        <Title>
            Grab upto 50% off on <br />
            selected headphones
        </Title>
        <Link href={'/shop'} className='bg-shop_dark_green/90 px-5 py-2 rounded-md text-sm font-semibold hover:text-white hover:bg-shop_dark_green hoverEffect'>Buy Now</Link>
      </div>
      <div>
        <Image
  src="/images/banner/banner_3.png"
  alt="banner"
  width={300}
  height={200}
  className="w-48 md:w-60 lg:w-72"
/>
      </div>
    </div>
  )
}

export default homebanner
