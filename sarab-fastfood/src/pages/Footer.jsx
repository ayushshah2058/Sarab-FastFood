import React from 'react'
import { FaInstagram, FaPhone, FaTwitter } from 'react-icons/fa6'
import { MdEmail, MdFacebook, MdLocationPin, MdWhatsapp } from 'react-icons/md'

const Footer = () => {
  return (
    <>
    <footer className='bg-[#15301f]  text-white px-16 py-8 '>

        <div className='grid grid-cols-5 justify-between m-8'>
            <div className='col-span-2 px-4 '>
                 <a class="brand-logo text-3xl font-bold " href="#home">🍔 Sarab<span className='text-red-600'>.</span></a>
                 <p className='my-8 text-gray-400'>Premium fast food crafted with fresh ingredients, bold flavor, and a whole lot of heart - serving the city since 2017.</p>
                 <ul className='flex gap-4 items-center text-2xl text-gray-400'>
                                 
                                 <li><MdFacebook className=''/></li>
                                 <li><FaInstagram/></li>
                                 <li><FaTwitter/></li>
                                 <li><MdWhatsapp/></li>
                </ul>
            </div>
            <div>
                <ul className='text-sm/8'>
                    <li className='font-bold'>Quick Links</li>
                    <li className='font-light text-gray-300 hover:text-[#f2a73a]'>Home</li>
                    <li className='font-light text-gray-300 hover:text-[#f2a73a]'>About us</li>
                    <li className='font-light text-gray-300 hover:text-[#f2a73a]'>Menu</li>
                    <li className='font-light text-gray-300 hover:text-[#f2a73a]'>Our Chefs</li>
                    <li className='font-light text-gray-300 hover:text-[#f2a73a]'>Blog</li>
                </ul>
            </div>
            <div>
                <ul className='text-sm/8'>
                    <li className='font-bold'>Categories</li>
                    <li className='font-light text-gray-300 hover:text-[#f2a73a]'>Burger</li>
                    <li className='font-light text-gray-300 hover:text-[#f2a73a]'>Pizza</li>
                    <li className='font-light text-gray-300 hover:text-[#f2a73a]'>Crispy Chicken</li>
                    <li className='font-light text-gray-300 hover:text-[#f2a73a]'>Fries</li>
                    <li className='font-light text-gray-300 hover:text-[#f2a73a]'>Shakes</li>
                </ul>
            </div>
            <div className='flex'>
                 <ul className=' gap-4 text-sm/8'>
                    <li className='font-bold'>Get In Touch</li>
                                <li className=' items-center flex gap-2 text-gray-400 text-sm/8'>
                                    <FaPhone className='text-[#f2a73a]  ' />
                                    <p>+880 1234-567890</p>
                                </li>
                                <li className=' items-center flex gap-2 text-gray-400 text-sm/8'>
                                    <MdEmail className='text-[#f2a73a] ' />
                                    <p>hello@sarabfood.com</p>
                                </li>
                                <li className=' items-center flex gap-2 text-gray-400 text-sm/8'>
                                    <MdLocationPin className='text-[#f2a73a] ' />
                                    <p>24 Gulshan Avenue, Dhaka 1212, Bangladesh</p>
                                </li>
                            </ul>
            </div>
            
        </div>
        <div>
            <p className='m-8 text-gray-400 border-t border-gray-400 py-2'>© 2026 Sarab Restaurant. All rights reserved.</p>
        </div>

    </footer>
    
    </>
  )
}

export default Footer