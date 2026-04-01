import React from 'react';

const Cart = ({ carts, setCarts }) => {
    return (
        <div className='max-w-7xl mx-auto'>
            <div className=' '>

                <h1 className='text-center'>Cart Is here</h1>
                <div className='space-y-4'>
                    {
                        carts.map(item => <div key={item.id} className='space-y-6'>
                            <div className='border-2 border-solid border-[pink] flex justify-between items-center p-4 '>
                                <div className='flex gap-3 justify-center items-center'>
                                    <img src={item.image} alt="" className='h-20 w-20' />
                                    <h1>{item.name}</h1>
                                </div>

                                <div>
                                    <h1>{item.price}</h1>
                                </div>
                            </div>

                        </div>)
                    }
                    </div>

                </div>
            </div>
            );
};

            export default Cart;