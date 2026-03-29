import React, { use } from 'react';
import Card from '../card/Card';

const Models = ({ modelPromise ,carts,setCarts}) => {

    const models = use(modelPromise);
    // console.log("AI models are here ", models);

    return (
        <>
        <div className='text-center'>
            <h1 className='text-6xl font-bold'>Choose your AI Models</h1>
            <p>One subscription gives you access to all frontier AI Models</p>
        </div>



            <div className='grid mb-8 mt-8 grid-cols-1 md:grid-cols-2  lg:grid-cols-3 container mx-auto gap-2'>


                {
                    models.map((model, index) => <Card  key={index} model={model} carts={carts} setCarts={setCarts}></Card>)
                }
                {/* <Card/> */}

            </div>
        </>
    );
};

export default Models;