import React, { useState } from 'react';
import { toast } from 'react-toastify';

const Card = ({ model,carts,setCarts }) => {
        const [isSubscribed,setIsSubscribed]=useState(false);
        const handleSubscription=()=>{

            setIsSubscribed(true)
            toast.success("Subscribed and Items added to Cart  !!")
            setCarts([...carts,model])
        }
    
  return (
    <div className="p-4">
      <div className="card bg-base-100 w-96 shadow-md hover:shadow-2xl transition-shadow duration-300 rounded-2xl overflow-hidden">
        
        {/* Image with hover zoom */}
        <figure className="overflow-hidden">
          <img
            src={model.image}
            alt={model.title}
            className="w-full rounded-2xl h-48 object-contain transform transition-transform duration-300 hover:scale-110"
          />
        </figure>

        {/* Card Body */}
        <div className="card-body">
          {/* Title with gradient effect */}
          <h2 className="card-title text-2xl font-bold bg-gradient-to-r from-purple-500 to-pink-500 text-transparent bg-clip-text">
            {model.title}
          </h2>

          {/* Description with line breaks */}
          <p className="text-gray-600 whitespace-pre-line">{model.description}</p>

          {/* Price */}
          <p className="font-bold text-xl mt-2">
            {model.price === 0 ? "Free" : `$${model.price}/month`}
          </p>

          {/* Status badge */}
          <span className={`absolute top-2 right-2 px-2 py-1 rounded-full text-xs font-semibold ${
    model.status === "popular" ? "bg-red-500 text-white" :
    model.status === "favourite" ? "bg-pink-500 text-white" :
    "bg-yellow-400 text-black"
  }`}>
            {model.status}
          </span>

          {/* Subscribe button */}
          <div className="card-actions justify-end mt-4">
            <button onClick={()=>handleSubscription()} className="btn btn-primary bg-red-500 text-white rounded-2xl hover:bg-red-600 transition-colors duration-300">

                {isSubscribed?"Subscribed":"Subscribe Now"}
            
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Card;