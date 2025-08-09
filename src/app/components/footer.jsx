import Image from 'next/image'
import React from 'react'
import image1 from '../images/Links.png'
import image2 from '../images/Vertical-Menu.svg'

const Footer = () => {
  return (
    <div>
    


    <div className='hidden sm:block'>

    
    <div className='bg-[#0F172A] text-white p-[40px]'>

    <div className='w-[92%] border-b-1 border-[#334155] pb-[35px] m-auto flex items-start justify-between'>
    <Image alt='img1' src={image1} />
    <div className='flex flex-col items-start gap-[20px]'>
        <p className='font-bold text-[18px]'>Product</p>
        <p className='font-[500]'>Pricing</p>
        <p className='font-[500]'>Overview</p>
        <p className='font-[500]'>Browse</p>
        <p className='font-[500]'>Accessibility</p>
    </div>
    <div className='flex flex-col items-start gap-[20px]'>
        <p className='font-bold text-[18px]'>Solutions</p>
        <p className='font-[500]'>Brainstorming</p>
        <p className='font-[500]'>Ideation</p>
        <p className='font-[500]'>Wireframing</p>
        <p className='font-[500]'>Research</p>
    </div>
    <div className='flex flex-col items-start gap-[20px]'>
        <p className='font-bold text-[18px]'>Resources</p>
        <p className='font-[500]'>Help Center</p>
        <p className='font-[500]'>Blog</p>
        <p className='font-[500]'>Tutorials</p>
        <p className='font-[500]'>FAQs</p>
    </div>
    <div className='flex flex-col items-start gap-[20px]'>
        <p className='font-bold text-[18px]'>Support</p>
        <p>Contact Us</p>
        <p>Developers</p>
        <p>Documentation</p>
        <p>Integrations</p>
    </div>
    <div className='flex flex-col items-start gap-[20px]'>
        <p className='font-bold text-[18px]'>Company</p>
        <p className='font-[500]'>About</p>
        <p className='font-[500]'>Press</p>
        <p className='font-[500]'>Events</p>
        <p className='font-[500]'>Request Demo</p>
    </div>
    </div>
    <div className='w-[92%] m-auto flex items-center justify-between mt-[30px]'>
        <p className='text-[#475569] font-[500] text-[17px]'>uteach @ 2023. All rights reserved.</p>
        <Image alt='img1' src={image2} />
    </div>
    </div>
    </div>






    <div className='sm:hidden'>
    <div className='bg-[#0F172A] text-white p-[30px]'>

    <div className='w-[96%] border-b-1 border-[#334155] pb-[35px] m-auto flex flex-col gap-[55px] items-start justify-between'>
    <Image alt='img1' src={image1} />
    <div className='flex flex-col items-start gap-[20px]'>
        <p className='font-bold text-[18px]'>Product</p>
        <p className='font-[500]'>Pricing</p>
        <p className='font-[500]'>Overview</p>
        <p className='font-[500]'>Browse</p>
        <p className='font-[500]'>Accessibility</p>
    </div>
    <div className='flex flex-col items-start gap-[20px]'>
        <p className='font-bold text-[18px]'>Solutions</p>
        <p className='font-[500]'>Brainstorming</p>
        <p className='font-[500]'>Ideation</p>
        <p className='font-[500]'>Wireframing</p>
        <p className='font-[500]'>Research</p>
    </div>
    <div className='flex flex-col items-start gap-[20px]'>
        <p className='font-bold text-[18px]'>Resources</p>
        <p className='font-[500]'>Help Center</p>
        <p className='font-[500]'>Blog</p>
        <p className='font-[500]'>Tutorials</p>
        <p className='font-[500]'>FAQs</p>
    </div>
    <div className='flex flex-col items-start gap-[20px]'>
        <p className='font-bold text-[18px]'>Support</p>
        <p>Contact Us</p>
        <p>Developers</p>
        <p>Documentation</p>
        <p>Integrations</p>
    </div>
    <div className='flex flex-col items-start gap-[20px]'>
        <p className='font-bold text-[18px]'>Company</p>
        <p className='font-[500]'>About</p>
        <p className='font-[500]'>Press</p>
        <p className='font-[500]'>Events</p>
        <p className='font-[500]'>Request Demo</p>
    </div>
    </div>
    <div className='w-[98%] m-auto flex flex-col gap-[25px] items-center justify-between mt-[30px]'>
        <p className='text-[#475569] font-[500] text-[17px]'>uteach @ 2023. All rights reserved.</p>
        <Image alt='img1' src={image2} />
    </div>
    </div>
    </div>

    </div>
  )
}

export default Footer