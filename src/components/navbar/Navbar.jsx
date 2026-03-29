import React from 'react';
import { IoCartOutline } from 'react-icons/io5';
import navImg from '../../assets/logo.png'

const Navbar = () => {
    
    return (
        <>
            <div className="navbar bg-base-100 shadow-sm">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                        </div>
                        <ul
                            tabIndex="-1"
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                           <li>Home</li>
                        <li>About</li>
                        <li>Services</li>
                        <li>Contact</li>
                        </ul>
                    </div>
                    <img src={navImg} className='h-10' alt="" />
                    <a className="btn btn-ghost text-xl">AI Hub</a>
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal flex gap-4 font-bold px-1">
                        <li>Home</li>
                        <li>About</li>
                        <li>Services</li>
                        <li>Contact</li>
                    </ul>
                </div>
                <div className="navbar-end flex gap-2">
                    <a href="" className='btn rounded-full text-orange-400'> <IoCartOutline /> </a>
                    <a className="btn rounded-full text-white bg-orange-500">Get started</a>
                </div>
            </div>
        </>
    );
};

export default Navbar;

//function method component hooks
//props
//parent-->child component(its known as unidirectional-one way data binding )
//lifting state up