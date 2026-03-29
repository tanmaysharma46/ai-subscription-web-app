import React from 'react';
import heroImg from '../../../assets/banner.png';
import { BsStars } from 'react-icons/bs';
import { FaArrowRightLong } from 'react-icons/fa6';
import { TiTick } from 'react-icons/ti';

const Banner = () => {
    return (
        <section className="relative overflow-hidden bg-white pt-16 pb-8 md:pt-24">
            {/* Background Subtle Gradient Blobs (Optional Decor) */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-20 pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-red-200 blur-[120px] rounded-full"></div>
                <div className="absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] bg-orange-100 blur-[100px] rounded-full"></div>
            </div>

            <div className="container mx-auto px-6 lg:px-12">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
                    
                    {/* --- Left Content --- */}
                    <div className="flex-1 text-center lg:text-left space-y-8 animate-fadeIn">
                        {/* Badge */}
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-50 border border-red-100 text-red-600 font-bold text-sm shadow-sm">
                            <BsStars className="animate-pulse" />
                            <span>Frontier AI Models</span>
                        </div>

                        {/* Heading */}
                        <div className="space-y-2">
                            <h1 className="text-5xl md:text-7xl font-black text-gray-900 tracking-tight">
                                One <span className="text-red-600">Subscription</span>
                            </h1>
                            <h2 className="text-4xl md:text-6xl font-extrabold bg-gradient-to-r from-orange-500 via-red-500 to-yellow-500 bg-clip-text text-transparent">
                                All the AIs You Need
                            </h2>
                        </div>

                        {/* Description */}
                        <p className="text-gray-500 text-lg md:text-xl max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium">
                            Experience the full spectrum of frontier intelligence — all the 
                            advanced AI models, unified under a single, powerful subscription.
                        </p>

                        {/* Action Buttons */}
                        <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
                            <button className="group btn h-auto py-4 px-8 bg-red-600 hover:bg-red-700 text-white border-none rounded-2xl text-lg font-bold transition-all shadow-xl hover:shadow-red-200 active:scale-95">
                                Get Unlimited Access 
                                <FaArrowRightLong className="ml-2 group-hover:translate-x-2 transition-transform" />
                            </button>
                        </div>

                        {/* Features List */}
                        <div className="flex flex-wrap gap-6 justify-center lg:justify-start pt-4 border-t border-gray-100">
                            {[
                                "50+ Frontier Models",
                                "No Usage Limits",
                                "Cancel Anytime"
                            ].map((feature, idx) => (
                                <div key={idx} className="flex items-center gap-2 text-gray-600 font-semibold text-sm">
                                    <div className="bg-green-100 text-green-600 p-0.5 rounded-full">
                                        <TiTick size={18} />
                                    </div>
                                    {feature}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* --- Right Image --- */}
                    <div className="flex-1 relative group">
                        {/* Shadow Effect behind image */}
                        <div className="absolute inset-0 bg-red-100 rounded-[3rem] rotate-3 scale-95 opacity-50 transition-transform group-hover:rotate-6"></div>
                        <img
                            src={heroImg}
                            alt="Frontier AI Banner"
                            className="relative w-full max-w-lg mx-auto rounded-[3rem] shadow-2xl transform transition-all duration-700 hover:-translate-y-4"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Banner;