import React from 'react'
import Header from './Header'
import Footer from './Footer'
import '../index.css'
import { FaStar } from "react-icons/fa6";
import Cards1 from '../components/cards1';

const Home = () => {
  return (
    <>
    <Header/>

    {/* Hero */}
    <section className='hero max-w-7xl mx-32 flex items-center'>
        <div className="left-hero w-1/2 ">

            <p className='italic my-4 text-red-600 text-2xl'>Hot, Fresh & Ready</p>
            <p className='text-6xl text-[#241609] font-extrabold my-4'>Delicious Fast <br/>Food For<span className='italic text-[#ca1d23]'>Today</span></p>
            <p className='text-[#a19483] my-2 font-medium'>Sarab brings together bold flavors and premium ingredients - handcrafted burgers, wood-fired pizza and crispy classics, made fresh and delivered fast.</p>
            <div className='flex gap-4 my-2'>
                <p className='px-6 py-2 rounded-4xl bg-red-600 text-white font-medium'><a href="">Order Online</a></p>
                <p className='px-6 py-2 rounded-4xl bg-transparent border-2 text-black font-medium'><a href="">Order Online</a></p>
            </div>

        </div>
        <div className="right-hero w-1/2">
        <div className='bg-amber-400 rounded-full p-8'>
            <img src="https://sarab-chi.vercel.app/img/banner-img.jpg" alt="" className='rounded-full size-120 border-8 border-white'/>
        </div>
        </div>
    </section>
    <div className='bg-[#241609] p-4 italic '>
        <ul className='flex justify-evenly'>
            <li className='text-amber-100 flex gap-4 items-center text-xl'><FaStar className="text-amber-400"/> Fresh Ingredients</li>
            <li className='text-amber-100 flex gap-4 items-center text-xl'><FaStar className="text-amber-400"/> Fast Delivery</li>
            <li className='text-amber-100 flex gap-4 items-center text-xl'><FaStar className="text-amber-400"/> Best Quality</li>
            <li className='text-amber-100 flex gap-4 items-center text-xl'><FaStar className="text-amber-400"/> Premium Taste</li>
            <li className='text-amber-100 flex gap-4 items-center text-xl'><FaStar className="text-amber-400"/> Made With Love</li>
        </ul>
    </div>
    <section className='cooking text-center'>

        <p className='italic text-red-800 font-medium my-2'>--- What's Cooking</p>
        <p className='text-4xl font-bold my-2'>Browse Fast Food<span className='text-red-800'>Categories</span></p>
        
    </section>
   <section>
    <Cards1/>
   </section>

    <Footer/>
    </>
  )
}

export default Home