import React, { use } from 'react';
import Card from '../card/Card';

const Models = ({ modelPromise, carts, setCarts }) => {
    const models = use(modelPromise);

    return (
        <section className="w-full py-12 px-4">
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
                <h1 className="text-4xl md:text-6xl font-black tracking-tighter text-gray-900 leading-tight">
                    Choose Your <br />
                    <span className="bg-gradient-to-r from-blue-600 via-purple-500 to-indigo-600 bg-clip-text text-transparent">
                        AI Workspace
                    </span>
                </h1>
                <p className="text-gray-500 font-medium">
                    One subscription gives you unlimited access to all frontier models.
                </p>
            </div>

            {/* Grid-e gap-6 theke 10 rakho ebong w-full koro */}
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 justify-center">
                    {models.map((model, index) => (
                        <div key={model.id || index} className="flex justify-center w-full">
                            <Card 
                                model={model} 
                                carts={carts} 
                                setCarts={setCarts} 
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Models;