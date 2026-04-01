import React, { use } from 'react';
import { FcCheckmark } from 'react-icons/fc';
import Bikescard from './Bikescard';

const Bikes = ({ bikesPromise ,carts,setCarts}) => {
    const bikes = use(bikesPromise)


    return (
        <div className='max-w-7xl mx-auto'>
            <div className='space-y-4'>
                <h1 className='text-7xl font-extrabold text-center'>Choise your Bike</h1>
                <p className='text-black/60 text-center'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Non modi sequi laborum quas aut?
                </p>
            </div>

            <div className='grid grid-cols-1 lg:grid-cols-3 gap-4 '>
                {bikes.map(bike => (<div key={bike.id} className="border-2 rounded-xl p-4 ">

                    <Bikescard bike={bike} carts={carts} setCarts={setCarts}></Bikescard>
                </div>))}
            </div>

        </div>
    );
};

export default Bikes;