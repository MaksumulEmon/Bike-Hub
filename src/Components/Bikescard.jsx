import React, { useState } from 'react';
import { FcCheckmark } from 'react-icons/fc';


const Bikescard = ({ bike, carts,setCarts }) => {

    const [isOrder, setOrder] = useState(false);

    const handelOrder = () => {
        setOrder(true);
        const isFound = carts.find((item) => item.id === bike.id )
         if(isFound){
            alert("Hello Allraedy")
            return
         }
        setCarts([...carts,bike])
        // console.log(bike);
    }
    return (
        <div className='space-y-3'>
            <div key={bike.id} className='flex justify-between'>

                <img src={bike.image} alt="#" className='h-20 w-20' />
                {
                    bike.type === "electric" && <p className='flex justify-center rounded py font-medium text-center text-[#0000bb]'>{bike.type}</p>
                }

                {
                    bike.type === "sports" && <p className='flex justify-center rounded py font-medium text-center text-[#bb0013]'>{bike.type}</p>
                }
                {
                    bike.type === "adventure" && <p className='flex justify-center rounded py font-medium text-center text-[#00bb10]'>{bike.type}</p>
                }
                {
                    bike.type === "cruisers" && <p className='flex justify-center rounded py font-medium text-center text-[#aebb00]'>{bike.type}</p>
                }
                {
                    bike.type === "standard" && <p className='flex justify-center rounded py font-medium text-center text-black'>{bike.type}</p>
                }

            </div>

            <h2 className='text-xl font-semibold'>{bike.name}</h2>

            <p className='text-black.60'> {bike.description}</p>
            {/* <p>{bike}</p> */}

            {/* Activity all  */}
            <div className='grid  items-left gap-1'>
                {
                    bike.features.map((feature, index) => (
                        <div key={index} className='flex items-center gap-2'>
                            <FcCheckmark></FcCheckmark>
                            <h4 className='font-medium text-[#627382]'>{feature}</h4>

                        </div>
                    ))
                }
            </div>

           <button onClick={handelOrder} className={`btn w-full ${isOrder ? "btn btn-secondary" :"btn btn-soft btn-secondary"}`} >{isOrder ? "Order Done" :"Order Now"}</button>

        </div>
    );
};

export default Bikescard;