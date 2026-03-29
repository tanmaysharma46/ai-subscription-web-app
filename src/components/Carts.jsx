import React from 'react';
import { toast } from 'react-toastify';
import { Trash2, ShoppingBag, CreditCard } from 'lucide-react';

const Carts = ({ carts, setCarts }) => {

    const handleRemoveOneItem = (item) => {
        const filteredArray = carts.filter(c => c.id !== item.id);
        toast.error(`${item.title.substring(0, 15)}... removed!`, {
            position: "bottom-right",
            theme: "colored"
        });
        setCarts(filteredArray);
    };

    const handleCheckout = () => {
        if (carts.length === 0) return;
        
        toast.success("Order Placed Successfully!", { 
            position: "top-center",
            theme: "colored" 
        });
        
        setCarts([]); 
    };

    const totalPrice = carts.reduce((sum, item) => sum + item.price, 0);

    return (
        <div className="min-h-screen bg-gray-50 py-10 px-4">
            <div className="max-w-5xl mx-auto">
                {carts.length === 0 ? (
                    <div className="text-center py-20 bg-white rounded-3xl shadow-sm border border-gray-100">
                        <ShoppingBag className="mx-auto h-16 w-16 text-gray-300 mb-4" />
                        <h2 className="text-2xl font-bold text-gray-800">Your cart is empty</h2>
                        <p className="text-gray-500 mt-2">Looks like you haven't added anything yet!</p>
                    </div>
                ) : (
                    <>
                        <header className="flex items-center justify-between mb-8">
                            <h1 className="text-3xl font-extrabold text-gray-900 flex items-center gap-3">
                                <ShoppingBag className="text-purple-600" /> Shopping Cart
                                <span className="text-lg font-medium text-gray-500">({carts.length} items)</span>
                            </h1>
                        </header>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-2 space-y-4">
                                {carts.map((item, index) => (
                                    <div
                                        key={item.id || index}
                                        className="group bg-white rounded-2xl p-4 flex gap-4 shadow-sm border border-transparent hover:border-purple-200 hover:shadow-md transition-all duration-300"
                                    >
                                        <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-xl border border-gray-100 bg-gray-50">
                                            <img
                                                src={item.image}
                                                alt={item.title}
                                                className="h-full w-full object-contain p-2 transition-transform duration-300 group-hover:scale-110"
                                            />
                                        </div>

                                        <div className="flex flex-1 flex-col">
                                            <div className="flex justify-between">
                                                <h3 className="text-lg font-bold text-gray-800 line-clamp-1">{item.title}</h3>
                                                <p className="text-lg font-bold text-purple-600">${item.price}</p>
                                            </div>
                                            <p className="text-sm text-gray-500 mt-1 line-clamp-2 leading-relaxed">
                                                {item.description}
                                            </p>
                                            <div className="flex justify-end mt-auto">
                                                <button
                                                    onClick={() => handleRemoveOneItem(item)}
                                                    className="flex items-center gap-1 text-red-500 hover:text-red-700 font-medium text-sm transition-colors"
                                                >
                                                    <Trash2 size={16} /> Remove
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="lg:col-span-1">
                                <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 sticky top-10">
                                    <h2 className="text-xl font-bold text-gray-800 mb-6">Order Summary</h2>
                                    
                                    <div className="space-y-4">
                                        <div className="flex justify-between text-gray-600">
                                            <span>Subtotal</span>
                                            <span>${totalPrice.toFixed(2)}</span>
                                        </div>
                                        <div className="flex justify-between text-gray-600">
                                            <span>Shipping</span>
                                            <span className="text-green-500 font-medium">Free</span>
                                        </div>
                                        <hr className="border-gray-100" />
                                        <div className="flex justify-between text-xl font-extrabold text-gray-900">
                                            <span>Total</span>
                                            <span>${totalPrice.toFixed(2)}</span>
                                        </div>
                                    </div>

                                    <button
                                        onClick={handleCheckout}
                                        className="w-full mt-8 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-purple-200 transition-all active:scale-[0.98]"
                                    >
                                        <CreditCard size={20} />
                                        Proceed to Checkout
                                    </button>
                                    
                                    <p className="text-center text-xs text-gray-400 mt-4 italic">
                                        Secure payment powered by Stripe
                                    </p>
                                </div>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default Carts;