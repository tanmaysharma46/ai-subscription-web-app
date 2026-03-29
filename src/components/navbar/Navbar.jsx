import React from 'react';
import { IoCartOutline } from 'react-icons/io5';
import navImg from '../../assets/logo.png';

const Navbar = () => {
    return (
        <nav className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm transition-all duration-300">
            <div className="container mx-auto px-4 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    
                    {/* --- Logo Section --- */}
                    <div className="flex items-center gap-3 group cursor-pointer">
                        <div className="relative overflow-hidden rounded-xl p-1 transition-transform group-hover:scale-110">
                            <img src={navImg} className="h-10 w-auto object-contain" alt="Logo" />
                        </div>
                        <span className="text-2xl font-black tracking-tighter text-gray-900">
                            AI<span className="text-orange-500">Hub</span>
                        </span>
                    </div>

                    {/* --- Desktop Navigation --- */}
                    <div className="hidden lg:flex items-center">
                        <ul className="flex items-center gap-8 text-sm font-bold text-gray-600 tracking-wide uppercase">
                            {['Home', 'About', 'Services', 'Contact'].map((item) => (
                                <li key={item} className="relative group overflow-hidden">
                                    <a href={`#${item.toLowerCase()}`} className="hover:text-gray-900 transition-colors duration-300">
                                        {item}
                                    </a>
                                    {/* Animated Underline */}
                                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-orange-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"></span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* --- Action Buttons --- */}
                    <div className="flex items-center gap-4">
                        {/* Cart Icon with subtle pulse */}
                        <div className="relative group">
                            <button className="p-2.5 rounded-full border border-gray-200 text-gray-600 hover:bg-orange-50 hover:text-orange-500 hover:border-orange-200 transition-all duration-300 shadow-sm">
                                <IoCartOutline size={22} />
                            </button>
                            {/* Optional Notification Dot */}
                            <span className="absolute top-1 right-1 h-2.5 w-2.5 bg-orange-500 rounded-full ring-2 ring-white"></span>
                        </div>

                        {/* CTA Button */}
                        <button className="hidden sm:inline-flex items-center px-6 py-2.5 rounded-full bg-gray-900 text-white text-sm font-bold shadow-lg shadow-gray-200 hover:bg-orange-600 hover:shadow-orange-200 transform transition-all active:scale-95">
                            Get started
                        </button>

                        {/* Mobile Menu Toggle (DaisyUI dropdown modified) */}
                        <div className="dropdown dropdown-end lg:hidden">
                            <label tabIndex={0} className="btn btn-ghost btn-circle">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
                                </svg>
                            </label>
                            <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow-xl bg-white border border-gray-100 rounded-2xl w-52 overflow-hidden animate-slideDown">
                                <li><a className="py-3 font-bold">Home</a></li>
                                <li><a className="py-3 font-bold">About</a></li>
                                <li><a className="py-3 font-bold">Services</a></li>
                                <li><a className="py-3 font-bold">Contact</a></li>
                                <li className="sm:hidden mt-2 border-t pt-2">
                                    <a className="bg-orange-500 text-white font-bold text-center">Get started</a>
                                </li>
                            </ul>
                        </div>
                    </div>

                </div>
            </div>
        </nav>
    );
};

export default Navbar;