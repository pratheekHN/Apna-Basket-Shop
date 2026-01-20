import React from 'react'
import Header from '@/components/header'
import Footer from '@/components/footer'

const ShopPage = () => {
  return (
    <div>
      <Header />
      <div className="py-20">
        <h1 className="text-3xl font-bold text-center">Shop Page</h1>
        <p className="text-center text-gray-600 mt-4">Products coming soon...</p>
      </div>
      <Footer />
    </div>
  )
}

export default ShopPage;
