import React from 'react'
import Image from "next/image";
import logo from '@/public/images/logo.png'

export const Header = () => {
  return (
    <header className="bg-white shadow-lg py-2 px-6 sm:py-2 sm:px-8 top-0 sticky mb-8">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center sm:items-start justify-between gap-4 sm:gap-0">
   
        <div className="flex items-center gap-4 w-full sm:w-auto">
          <Image
            src={logo}
            alt="JetOpinion Logo"
            className="w-16 h-16 sm:w-20 sm:h-20"
            priority
          />
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-black leading-tight">
              JetOpinion
            </h1>
            <p className="text-sm sm:text-base text-blue-400 font-semibold mt-1">
              Airline Service Analytics Platform
            </p>
          </div>
        </div>

     
        <div className="w-full sm:w-auto text-center sm:text-right">
          <p className="text-sm sm:text-md text-black font-medium">
            ML-powered insights from <span className="text-blue-400">23171</span> airline reviews
          </p>
        </div>
      </div>
    </header>
  )
}
