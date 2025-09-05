import React from 'react'
import { assets } from '../assets/assets'
import { Link } from 'react-router-dom'
const Footer = () => {
  return (
    <div className='md:mx-10'>
        <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>
            {/* left */}
            <div>
                <img className='mb-5 w-40' src={assets.logo} alt="" />
                <p className='w-full md:w-2/3 text-gray-900 leading-6'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Corrupti id a deleniti? Vel, ab nulla praesentium quaerat sunt quisquam saepe commodi, corporis dicta consequatur sit dolore, ad eaque iure fuga?</p>
            </div>
            {/* center */}
            <div>
                <p className='text-xl font-medium mb-5'>COMPANY</p>
                <ul className='flex flex-col gap-2 text-gray-600'>
                    <Link to="/" className='cursor-pointer hover:text-gray-900 hover:font-medium'>Home</Link>
                    <Link to="/about" className='cursor-pointer hover:text-gray-900 hover:font-medium'>About us</Link>
                    <Link to="/contact" className='cursor-pointer hover:text-gray-900 hover:font-medium'>Contact us</Link>
                    <Link to="/" className='cursor-pointer hover:text-gray-900 hover:font-medium'>Privacy & Policy</Link>
                </ul>
            </div>
            {/* right */}
            <div>
                <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
                <ul className='flex flex-col gap-2 text-gray-600'>
                    <li className='cursor-pointer hover:text-gray-900 hover:font-medium'>+91 9239283929</li>
                    <li className='cursor-pointer hover:text-gray-900 hover:font-medium'>prescripto@gmail.com</li>
                </ul>
            </div>
        </div>
        {/* copyright */}
        <div>
            <hr className='border-none outline-none h-[1px] bg-gray-600'/>
            <p className='py-5 text-sm text-center'>copyright 2025 &copy; Prescript- All right reserved</p>
        </div>
    </div>
  )
}

export default Footer