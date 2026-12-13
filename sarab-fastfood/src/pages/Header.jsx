import React from 'react'
import { FaCartShopping, FaCarTunnel, FaCircle, FaInstagram, FaPhone, FaTwitter } from "react-icons/fa6";
import { MdEmail, MdFacebook, MdLocationPin, MdWhatsapp } from "react-icons/md";
const Header = () => {
  return (
    <>
    <header className=''>

        
            <div className='flex justify-around p-2 bg-[#15301f] text-white '>
            <ul className='flex  gap-4'>
                <li className=' items-center flex gap-2'>
                    <FaPhone className='text-[#f2a73a] ' />
                    <p>+880 1234-567890</p>
                </li>
                <li className=' items-center flex gap-2'>
                    <MdEmail className='text-[#f2a73a]' />
                    <p>hello@sarabfood.com</p>
                </li>
                <li className=' items-center flex gap-2'>
                    <MdLocationPin className='text-[#f2a73a]' />
                    <p>24 Gulshan Avenue, Dhaka</p>
                </li>
            </ul>
            <ul className='flex gap-4 items-center'>
                <li className='flex items-center gap-4'><FaCircle className='text-green-500 text-xs'/>
                <p>Open Now: 10:00 AM - 11:00 PM</p>
                </li>
                <li><MdFacebook className=''/></li>
                <li><FaInstagram/></li>
                <li><FaTwitter/></li>
                <li><MdWhatsapp/></li>
            </ul>
            </div>

            <nav className='bg-[#fff9f1]  text-black flex justify-evenly items-center py-3 shadow-lg/5'>
                <a class="brand-logo text-3xl font-bold" href="#home">🍔 Sarab<span className='text-red-600'>.</span></a>
                <ul className='flex gap-4 '>
                    <li className='py-1 hover:border-b-2 border-red-700'><a href="#home" className=' hover:text-red-700 font-medium'>Home</a></li>
                    <li className='py-1 hover:border-b-2 border-red-700'><a href="#home" className=' hover:text-red-700 font-medium'>About</a></li>
                    <li className='py-1 hover:border-b-2 border-red-700'><a href="#home" className=' hover:text-red-700 font-medium'>Menu</a></li>
                    <li className='py-1 hover:border-b-2 border-red-700'><a href="#home" className=' hover:text-red-700 font-medium'>Gallery</a></li>
                    <li className='py-1 hover:border-b-2 border-red-700'><a href="#home" className=' hover:text-red-700 font-medium'>Team</a></li>
                    <li className='py-1 hover:border-b-2 border-red-700'><a href="#home" className=' hover:text-red-700 font-medium'>Reserve</a></li>
                    <li className='py-1 hover:border-b-2 border-red-700'><a href="#home" className=' hover:text-red-700 font-medium'>Blog</a></li>
                    <li className='py-1 hover:border-b-2 border-red-700'><a href="#home" className=' hover:text-red-700 font-medium'>Contact</a></li>
                </ul>
                <ul className='flex gap-4 items-center'>
                    <li><a href=""><FaCartShopping/></a></li>
                    <li className='px-6 py-2 rounded-4xl bg-red-600 text-white font-medium'><a href="">Order Online</a></li>
                </ul>


            </nav>

    </header>
    
    
    
    </>
  )
}

export default Header