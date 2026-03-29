import React, { useState } from 'react';
import Models from '../models/Models';
import Carts from '../Carts';

const Tabs = ({ modelPromise, carts, setCarts }) => {
    const [activeTab, setActiveTab] = useState("model");

    return (
        <div className="w-full max-w-4xl mx-auto mt-10">
            {/* Tab Navigation Container */}
            <div className="flex justify-center mb-8">
                <div className="inline-flex p-1 bg-gray-100/50 backdrop-blur-md border border-gray-200 rounded-2xl shadow-sm">
                    {/* Models Tab */}
                    <button
                        onClick={() => setActiveTab("model")}
                        className={`px-8 py-2.5 text-sm font-semibold transition-all duration-300 rounded-xl ${
                            activeTab === "model"
                                ? "bg-white text-blue-600 shadow-md transform scale-105"
                                : "text-gray-500 hover:text-gray-700 hover:bg-gray-200/50"
                        }`}
                    >
                        Models
                    </button>

                    {/* Cart Tab */}
                    <button
                        onClick={() => setActiveTab("cart")}
                        className={`relative px-8 py-2.5 text-sm font-semibold transition-all duration-300 rounded-xl ${
                            activeTab === "cart"
                                ? "bg-white text-blue-600 shadow-md transform scale-105"
                                : "text-gray-500 hover:text-gray-700 hover:bg-gray-200/50"
                        }`}
                    >
                        Cart
                        {carts.length > 0 && (
                            <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] text-white ring-2 ring-white">
                                {carts.length}
                            </span>
                        )}
                    </button>
                </div>
            </div>

            {/* Content Area with Animation */}
            <div className="transition-opacity duration-500 ease-in-out">
                {activeTab === "model" ? (
                    <div className="animate-fadeIn">
                        <Models carts={carts} setCarts={setCarts} modelPromise={modelPromise} />
                    </div>
                ) : (
                    <div className="animate-fadeIn">
                        <Carts carts={carts} setCarts={setCarts} />
                    </div>
                )}
            </div>
        </div>
    );
};

export default Tabs;