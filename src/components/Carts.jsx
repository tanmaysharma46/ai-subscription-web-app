import React from 'react';
import { toast, ToastContainer } from 'react-toastify';

const Carts = ({ carts, setCarts }) => {

    const handleRemoveAll = () => {
        toast.error("removed")
        setCarts([]);

    }
    const handleRemoveOneItem=(item)=>{
        const filteredArray=carts.filter(c=>c.id !== item.id)
        // console.log(item);
        // console.log("remove all clicked")

        toast.error("item removed!!")
        setCarts(filteredArray)


    }
    console.log(carts);

    const totalPrice = carts.reduce((sum, item) => sum + item.price, 0)
    return (

        <>
            <div>
                {
                    carts.length === 0 ? <p className='text-center text-2xl font-bold m-5 border-2 container mx-auto rounded-2xl'>Cart is empty</p> :
                        <><h1 className='text-4xl text-center font-bold m-5'>Your Carts are here </h1>
                            <div>


                                <div className='container mx-auto grid grid-cols-1 gap-5' >



                                    {
                                        carts.map((item, index) => <div
                                            key={index}
                                            item={item}

                                        >
                                            <div className="card w-auto bg-base-100  m-8 card-xs shadow-sm">
                                                <div className="card-body">
                                                    <div className='flex gap-2'>
                                                        <img src={item.image} className='rounded-2xl h-30' alt="" />
                                                        <div>
                                                            <h2 className="card-title text-2xl">{item.title}</h2>
                                                            <p className='mt-4'>{item.description}</p>

                                                        </div>
                                                    </div>
                                                    <div className="justify-end card-actions">
                                                        <button className="btn btn-primary rounded-full bg-gradient-to-r from-red-500 to-yellow-400 " onClick={()=>handleRemoveOneItem(item)}>Remove Cart</button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>)


                                    }
                                </div>
                                <div className='flex justify-between container bg-black mx-auto  p-5 rounded-2xl m-5' >
                                    <div className='text-white font-bold text-4xl'>Total carts</div>
                                    <div className='text-white'>${totalPrice}</div>

                                </div>
                                <div className='container m-5 mx-auto'>
                                    <button onClick={() => handleRemoveAll()} className='btn w-full text-3xl h-20 rounded-2xl text-white font-bold  bg-red-500'>  Procced to CheckOut</button>

                                </div>
                            </div>

                        </>

                }
            </div>
        </>


    );
};

export default Carts;