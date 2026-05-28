import Image from 'next/image'
import React from 'react'

const HappyTravelers = () => {
  return (
        <div className="w-full bg-white">
          <div className="relative w-full h-80 md:h-96">
            <Image
              src="/terms-and-conditions.jpg"
              alt="Terms and Conditions"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black opacity-50"></div>
          </div>
        </div>
  )
}

export default HappyTravelers