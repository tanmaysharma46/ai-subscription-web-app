import React from 'react';
import heroImg from '../../../assets/banner.png'
import { BsStars } from 'react-icons/bs';
import { FaArrowRightLong } from 'react-icons/fa6';
import { TiTick } from 'react-icons/ti';

const Banner = () => {
    return (
        <>

            <div className="hero bg-base-200 min-h-screen">
                <div className="hero-content flex-col lg:flex-row-reverse">
                    <img
                        src={heroImg}
                        className="max-w-sm rounded-lg shadow-2xl"
                    />
                    <div>
                        <h2 className='border-red-400 border-2 btn rounded-full text-red-400 bg-red-100'> <BsStars></BsStars> Frontier AI Models</h2>
                        <h1 className="text-5xl font-bold text-red-600">One Subscription</h1>
                        <h1 className="text-5xl font-bold bg-gradient-to-r from-orange-500 to-yellow-400 text-transparent bg-clip-text">All the AIs You Need</h1>
                        <p className="py-6">
                           Experience the full spectrum of frontier intelligence - all 
the <br /> most advanced AI models,unified under a single ,powerful  <br />subscription.

                        </p>
                        <button className="btn bg-red-500 text-white rounded-2xl">Get Unlimited Access <FaArrowRightLong/> </button>
                        <div className='flex gap-2 mt-2 '>
                            <p className='flex'><TiTick></TiTick>50+ Frontier Models</p>
                            <p className='flex'><TiTick></TiTick>No Usage Limits</p>
                            <p className='flex'><TiTick></TiTick>Cancel Anytime</p>

                        </div>
                    </div>
                </div>
            </div>
            <hr />

            {/* <div className='flex gap-5 mt-5 justify-center'>

                <button className='btn rounded-full w-40 text-white bg-gradient-to-r from-red-500  to-yellow-500'>Models</button>
                <button className='btn border-2 border-r-white text-[#727272]  rounded-full w-40'>Cart(0)</button>
            </div> */}


        </>
    );
};

export default Banner;