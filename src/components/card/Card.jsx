import React from 'react';
import { toast } from 'react-toastify';

const Card = ({ model, carts, setCarts }) => {
    const isSubscribed = carts.some(item => item.id === model.id);

    const handleSubscription = () => {
        if (!isSubscribed) {
            setCarts([...carts, model]);
            toast.success(`${model.title} added!`);
        }
    };

    return (
        /* 1. w-96 kete w-full koro ebong max-w-sm add koro */
        <div className="card w-full max-w-[380px] bg-white border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-300 rounded-[2.5rem] overflow-hidden mx-auto">
            
            {/* 2. Image container-ke responsive koro */}
            <figure className="relative h-48 sm:h-56 bg-gray-50 overflow-hidden m-3 rounded-[2rem]">
                <img
                    src={model.image}
                    alt={model.title}
                    className="w-full h-full object-contain p-4 transform transition-transform duration-700 hover:scale-110"
                />
                <div className="absolute top-3 right-3">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-sm ${
                        model.status === "popular" ? "bg-orange-500 text-white" :
                        model.status === "favourite" ? "bg-rose-500 text-white" :
                        "bg-amber-400 text-black"
                    }`}>
                        {model.status}
                    </span>
                </div>
            </figure>

            <div className="card-body p-6 pt-2">
                <div className="flex justify-between items-start mb-2 gap-2">
                    <h2 className="text-xl font-extrabold text-gray-800 tracking-tight leading-tight shrink">
                        {model.title}
                    </h2>
                    <div className="text-right whitespace-nowrap">
                        <span className="text-xl font-black text-blue-600">
                            {model.price === 0 ? "Free" : `$${model.price}`}
                        </span>
                    </div>
                </div>

                <p className="text-gray-500 text-sm line-clamp-2 mb-4 leading-relaxed h-10">
                    {model.description}
                </p>

                <div className="card-actions mt-auto">
                    <button 
                        disabled={isSubscribed}
                        onClick={handleSubscription} 
                        className={`w-full py-3 rounded-2xl font-bold transition-all duration-300 ${
                            isSubscribed 
                            ? "bg-emerald-50 text-emerald-600 cursor-not-allowed border border-emerald-100" 
                            : "bg-gray-900 text-white hover:bg-blue-600 active:scale-95"
                        }`}
                    >
                        {isSubscribed ? "Subscribed" : "Subscribe Now"}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Card;