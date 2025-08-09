import React from 'react'
import image1 from '../images/Logo-colored.png'
import Image from "next/image";


const Header = () => {
  return (
    <div>
    

    <div className='hidden sm:block'>
    <div className='w-[94%] m-auto  p-[15px] flex items-center justify-between'>
    <div className='flex items-center gap-[35px] text-[#0F172A] font-[700] text-[17px]'>
        <Image alt='image1' src={image1} />
        <p>Products</p>
        <p>Solutions</p>
        <p>Pricing</p>
        <p>Resources ▽</p>
    </div>
    <div className='flex items-center gap-[16px] text-[#0F172A] font-[700]'>
        <button>Log In</button>
        <button className='border border-[#0F172A] rounded-md px-[20px] py-[7px] cursor-pointer'>Sign Up Now</button>
    </div>
    </div>
    </div>




    <div className='sm:hidden'>

    <div className='w-[98%] m-auto p-[15px] flex items-center justify-between'>
    <Image alt='image1' src={image1} />
    <button><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" /></svg></button>
    </div>

    </div>

    </div>
  )
}

export default Header