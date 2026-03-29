import React, { useState } from 'react';
import Models from '../models/Models';
import Carts from '../Carts';

const Tabs = ({modelPromise,carts,setCarts}) => {
    const [activeTab,setActiveTab]=useState("model");
    const handleCartbtn=()=>{
        setActiveTab("cart")
    }
    // console.log("btn is",activeTab);
    return (
        <>
            <div className="tabs mt-8 justify-center tabs-box border-transparent">
                <input type="radio" onClick={()=>setActiveTab("model")} name="my_tabs_1" className="tab rounded-full w-40 font-bold text-black " aria-label="Models" defaultChecked />
                <input type="radio" onClick={()=>handleCartbtn()} name="my_tabs_1" className="tab rounded-full  font-bold text-black" aria-label={`Cart (${carts.length})`} />
            </div>


            {activeTab==="model" && <Models carts={carts} setCarts={setCarts} modelPromise={modelPromise}  />}
            {activeTab==="cart"&& <Carts  carts={carts} setCarts={setCarts}/>}
        </>
    );
};

export default Tabs;